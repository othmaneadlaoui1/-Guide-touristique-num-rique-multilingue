SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS guide_touristique CHARACTER SET utf8mb4;
USE guide_touristique;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  type ENUM('tour','guide','general') NOT NULL,
  item_id INT NULL,
  item_name VARCHAR(200) NOT NULL,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  date_souhaitee DATE NOT NULL,
  participants INT NOT NULL,
  message TEXT,
  statut ENUM('En attente','Confirmée','Annulée') NOT NULL DEFAULT 'En attente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
INSERT INTO users (nom,email,password,role) VALUES ('Admin','admin@atlas.ma','$2y$10$7YqsVistGaJiNE4L71ZJ/uH6X4SxCD8iguAj0HByTjYhhjF37lH0S','admin');
