export interface UserRegisterInterface {
    userId?: string;
    userName?: string;
    userEmail?: string;
    userPhone?: string; 
    userPassword?: string;
    modified_on?: number;
    created_on?: Date;
    is_enabled?: boolean;
    is_deleted?: boolean;
}

