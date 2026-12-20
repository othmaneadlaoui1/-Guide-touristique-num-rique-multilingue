<?php
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
session_start();
header('Content-Type: application/json; charset=utf-8');

function out($data, $code = 200) { http_response_code($code); echo json_encode($data); exit; }
function fail($msg, $code = 400) { out(['error' => $msg], $code); }

try {
    $dbHost = getenv('DB_HOST') ?: 'localhost';
    $dbName = getenv('DB_NAME') ?: 'guide_touristique';
    $dbUser = getenv('DB_USER') ?: 'root';
    $dbPass = getenv('DB_PASS') !== false ? getenv('DB_PASS') : '';
    $db = new PDO("mysql:host=$dbHost;dbname=$dbName;charset=utf8mb4", $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    function run($sql, $p = []) { global $db; $s = $db->prepare($sql); $s->execute($p); return $s; }

    $r = $_GET['r'] ?? '';
    $post = $_SERVER['REQUEST_METHOD'] === 'POST';
    if ($post && stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) fail('JSON requis', 415);
    $in = $post ? (json_decode(file_get_contents('php://input'), true) ?: []) : [];
    $v = fn($k) => trim((string)($in[$k] ?? ''));

    $me = null;
    if (isset($_SESSION['uid'])) {
        $me = run('SELECT id,nom,email,role FROM users WHERE id=?', [$_SESSION['uid']])->fetch() ?: null;
    }
    $auth = function ($admin = false) use (&$me) {
        if (!$me) fail('Connexion requise', 401);
        if ($admin && $me['role'] !== 'admin') fail('Accès refusé', 403);
    };

    if ($r === 'me') out(['user' => $me]);

    if ($post && $r === 'register') {
        if ($v('nom') === '' || !filter_var($v('email'), FILTER_VALIDATE_EMAIL) || strlen($v('password')) < 8)
            fail('Nom, email valide et mot de passe (8 caractères min.) requis');
        if (run('SELECT 1 FROM users WHERE email=?', [$v('email')])->fetch()) fail('Email déjà utilisé', 409);
        run('INSERT INTO users (nom,email,password) VALUES (?,?,?)',
            [$v('nom'), $v('email'), password_hash($v('password'), PASSWORD_DEFAULT)]);
        session_regenerate_id(true);
        $_SESSION['uid'] = $db->lastInsertId();
        out(['user' => ['id' => $_SESSION['uid'], 'nom' => $v('nom'), 'email' => $v('email'), 'role' => 'user']]);
    }

    if ($post && $r === 'login') {
        $u = run('SELECT * FROM users WHERE email=?', [$v('email')])->fetch();
        if (!$u || !password_verify($v('password'), $u['password'])) fail('Email ou mot de passe incorrect', 401);
        session_regenerate_id(true);
        $_SESSION['uid'] = $u['id'];
        unset($u['password'], $u['created_at']);
        out(['user' => $u]);
    }

    if ($post && $r === 'logout') { session_destroy(); out(['ok' => true]); }

    if ($r === 'reservations') {
        $auth();
        if (!$post) {
            $all = $me['role'] === 'admin';
            out(run('SELECT * FROM reservations' . ($all ? '' : ' WHERE user_id=?') . ' ORDER BY id DESC',
                $all ? [] : [$me['id']])->fetchAll());
        }
        $n = (int)$v('participants');
        if ($v('nom') === '' || !filter_var($v('email'), FILTER_VALIDATE_EMAIL) || $v('phone') === ''
            || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $v('date')) || $v('date') < date('Y-m-d') || $n < 1 || $n > 10)
            fail('Formulaire invalide');
        $type = in_array($v('type'), ['tour', 'guide']) ? $v('type') : 'general';
        run('INSERT INTO reservations (user_id,type,item_id,item_name,nom,email,phone,date_souhaitee,participants,message)
             VALUES (?,?,?,?,?,?,?,?,?,?)',
            [$me['id'], $type, (int)$v('item_id') ?: null, $v('item_name') ?: 'Demande générale',
             $v('nom'), $v('email'), $v('phone'), $v('date'), $n, $v('message')]);
        out(['id' => $db->lastInsertId()], 201);
    }

    if ($post && $r === 'status') {
        $auth(true);
        if (!in_array($v('statut'), ['Confirmée', 'Annulée'])) fail('Statut invalide');
        run('UPDATE reservations SET statut=? WHERE id=?', [$v('statut'), (int)$v('id')]);
        out(['ok' => true]);
    }

    if ($r === 'users') { $auth(true); out(run('SELECT id,nom,email,role FROM users ORDER BY id')->fetchAll()); }

    if ($post && $r === 'delete_user') {
        $auth(true);
        run("DELETE FROM users WHERE id=? AND role='user'", [(int)$v('id')]);
        out(['ok' => true]);
    }

    $tables = [
        'villes' => ['name', 'region', 'image', 'shortDesc'],
        'guides' => ['prenom', 'nom', 'city', 'photo', 'price'],
        'tours'  => ['titre', 'lieu', 'prix', 'date', 'duree', 'image', 'guide_id'],
    ];
    $t = $_GET['t'] ?? '';
    if (isset($tables[$t])) {
        $cols = $tables[$t];
        if ($r === 'list') {
            $guides = [];
            if ($t === 'tours') foreach (run('SELECT * FROM guides')->fetchAll() as $g)
                $guides[$g['id']] = array_merge(json_decode($g['extra'], true), array_diff_key($g, ['extra' => 1]), ['id' => (int)$g['id']]);
            out(array_map(function ($row) use ($t, $guides) {
                $item = array_merge(json_decode($row['extra'], true), array_diff_key($row, ['extra' => 1]));
                $item['id'] = (int)$row['id'];
                if ($t === 'tours') {
                    $item['prix'] = (float)$row['prix'];
                    $item['guide'] = $guides[$row['guide_id']]
                        ?? ['prenom' => 'Guide', 'nom' => 'à définir', 'nomgroupe' => '', 'languages' => [], 'specialites' => []];
                }
                return $item;
            }, run("SELECT * FROM $t ORDER BY id")->fetchAll()));
        }
        if ($post) {
            $auth(true);
            $id = (int)$v('id');
            if ($r === 'delete') { run("DELETE FROM $t WHERE id=?", [$id]); out(['ok' => true]); }
            if ($r === 'save') {
                foreach ($cols as $c) if ($v($c) === '') fail("Champ requis : $c");
                foreach (['image', 'photo'] as $c)
                    if (in_array($c, $cols) && !preg_match('#^https?://#', $v($c))) fail('URL image invalide');
                $vals = array_map($v, $cols);
                if ($id) {
                    run("UPDATE $t SET " . implode(',', array_map(fn($c) => "`$c`=?", $cols)) . ' WHERE id=?', [...$vals, $id]);
                } else {
                    $extra = [
                        'villes' => ['category' => 'Culture', 'description' => $v('shortDesc'), 'position' => [31.79, -7.09],
                                     'attractions' => [], 'hotels' => [], 'restaurants' => []],
                        'guides' => ['nomgroupe' => '', 'languages' => ['Français', 'Arabe'], 'specialites' => [],
                                     'experience' => '', 'available' => true, 'email' => '', 'phone' => ''],
                        'tours'  => ['description' => $v('titre')],
                    ][$t];
                    run("INSERT INTO $t (`" . implode('`,`', $cols) . '`,extra) VALUES (' . str_repeat('?,', count($cols)) . '?)',
                        [...$vals, json_encode($extra, JSON_UNESCAPED_UNICODE)]);
                }
                out(['ok' => true]);
            }
        }
    }

    fail('Route inconnue', 404);
} catch (PDOException $e) {
    error_log($e->getMessage());
    fail('Erreur base de données', 500);
}
