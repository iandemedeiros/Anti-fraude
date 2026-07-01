import { Link } from 'react-router';
import { TrendingUp, Clock, ChevronRight, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface GolpeCardProps {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  nivel: 'Crítico' | 'Alto' | 'Médio' | 'Baixo';
  formato: string;
  vitimas?: string;
  atualizado?: string;
  essencial?: boolean;
}

export function GolpeCard({
  id,
  nome,
  descricao,
  categoria,
  nivel,
  formato,
  vitimas,
  atualizado,
  essencial,
}: GolpeCardProps) {
  const getNivelColor = (nivel: string) => {
    switch (nivel) {
      case 'Crítico':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Alto':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Médio':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Baixo':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <Link to={`/golpes/${id}`}>
      <Card className="h-full hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-red-500 hover:-translate-y-1">
        <CardContent className="p-5">
          {/* Header do Card */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                {essencial && (
                  <Badge className="bg-amber-100 text-amber-700 border-amber-200">
                    <Star className="w-3 h-3 mr-1" />
                    Essencial
                  </Badge>
                )}
                <Badge className={`${getNivelColor(nivel)} border text-xs`}>{nivel}</Badge>
              </div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2 line-clamp-2">{nome}</h3>
            </div>
          </div>

          {/* Descrição */}
          <p className="text-sm text-slate-600 mb-4 line-clamp-2">{descricao}</p>

          {/* Categoria e Formato */}
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="outline" className="text-xs">
              {categoria}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {formato}
            </Badge>
          </div>

          {/* Métricas */}
          {(vitimas || atualizado) && (
            <div className="flex items-center gap-4 text-xs text-slate-600 mb-3">
              {vitimas && (
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {vitimas}
                </span>
              )}
              {atualizado && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {atualizado}
                </span>
              )}
            </div>
          )}

          {/* CTA */}
          <Button variant="ghost" size="sm" className="w-full justify-between group">
            <span>Entender golpe</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
