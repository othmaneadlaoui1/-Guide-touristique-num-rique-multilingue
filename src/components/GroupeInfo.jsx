
import { Users, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const GroupeInfo = ({ groupe }) => {
  if (!groupe) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Users size={20} />
          Groupe : {groupe.nom}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {groupe.clients && groupe.clients.length > 0 ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground mb-3">
              {groupe.clients.length} participant{groupe.clients.length > 1 ? 's' : ''} :
            </p>
            <div className="space-y-2">
              {groupe.clients.map((client) => (
                <div key={client.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <User size={12} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {client.prenom} {client.nom}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {client.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Aucun participant enregistré</p>
        )}
      </CardContent>
    </Card>
  );
};

export default GroupeInfo;
