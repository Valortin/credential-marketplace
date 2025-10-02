export interface AIRID {
  address: string;
  id: string;
}

export interface Credential {
  vcHash: string;
  type: string;
  issuer: string;
}

export interface Proof {
  proof: any;
  publicSignals: any;
}