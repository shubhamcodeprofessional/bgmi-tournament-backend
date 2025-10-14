export interface UserTournamentInterface {
    tournamentId?: string;           
    tournamentName: string;          
    status: "open" | "recent";                     
    dateTime: string;                
    firstPrize: string;              
    secondPrize: string;             
    thirdPrize: string;               
    matchFees: string;               
    map: string;                    
    teamType: "solo" | "duo" | "squad"; 
}
