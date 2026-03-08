export interface Permesso {
  richiestaId: number;
  dataRichiesta: Date;        // DateTime → string ISO
  dataInizio: Date;
  dataFine: Date;
  oraInizio?: string;
  oraFine?: string;
  categoria: string;
  motivazione: string;
  stato: string;
  userIdentityId: number;
  dataValutazione?: string | null;
  userIdentityValutazioneId?: number | null;
  rowEnabled: boolean;
}