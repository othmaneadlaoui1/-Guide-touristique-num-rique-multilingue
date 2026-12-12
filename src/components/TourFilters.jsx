
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Filter, X } from 'lucide-react';

const TourFilters = ({ filters, onFiltersChange }) => {
  const handleFilterChange = (key, value) => {
    onFiltersChange(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    onFiltersChange({
      lieu: '',
      date: '',
      prix_min: '',
      prix_max: ''
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter size={20} />
          Filtres
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="lieu">Lieu</Label>
          <Input
            id="lieu"
            placeholder="Ex: Marrakech"
            value={filters.lieu}
            onChange={(e) => handleFilterChange('lieu', e.target.value)}
          />
        </div>
        
        <div>
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={filters.date}
            onChange={(e) => handleFilterChange('date', e.target.value)}
          />
        </div>
        
        <div>
          <Label htmlFor="prix_min">Prix minimum (€)</Label>
          <Input
            id="prix_min"
            type="number"
            placeholder="0"
            value={filters.prix_min}
            onChange={(e) => handleFilterChange('prix_min', e.target.value)}
          />
        </div>
        
        <div>
          <Label htmlFor="prix_max">Prix maximum (€)</Label>
          <Input
            id="prix_max"
            type="number"
            placeholder="1000"
            value={filters.prix_max}
            onChange={(e) => handleFilterChange('prix_max', e.target.value)}
          />
        </div>
        
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={clearFilters}
        >
          <X size={16} className="mr-2" />
          Effacer les filtres
        </Button>
      </CardContent>
    </Card>
  );
};

export default TourFilters;
