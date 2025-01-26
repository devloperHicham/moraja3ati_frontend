import { Groupe } from '../../settings/models/groupe';
import { AffectStudent } from './affect-student';

export interface AffectData {
  groupe: Groupe;
  classes: AffectStudent[];
}
