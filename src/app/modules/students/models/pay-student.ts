export interface PayStudent {
    id: number; 
    student_id: number; 
    groupe_id: number; 
    month_id: number; 
    classe_id: number; 
    date: string; 
    num: number; 
    code: string; 
    price_total : number;
    price_net: number; 
    price_get: number; 
    price_reste: number; 
    obs: string; 
    kind_payment: number; 
    student_name: string;
    level_name: string;
    month_name: string;
    active: number; 
    add_user: number; 
    edit_user: number; 
    delete_user: number; 
    cancel: number;
    updated_at: string;
}
