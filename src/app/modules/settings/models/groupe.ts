export interface Groupe {
    id: number;
    name: string;
    cycle_id: number;  
    level_id: number;   
    matiere_id: number;
    teacher_id: number;
    school_id: number;
    level_name: string;
    matiere_name: string;
    teacher_name: string;
    paiement_type: number;
    teacher_code: string;
    teacher_phone: string;
    nbr_seance: number;
    price: string;
    active: number;
}
