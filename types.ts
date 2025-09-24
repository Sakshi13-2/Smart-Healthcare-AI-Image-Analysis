
export interface AnalysisReport {
  findings: string;
  potentialConditions: string;
  confidenceLevel: string;
  recommendations: string;
}

export interface ImageFile {
  file: File;
  base64: string;
  mimeType: string;
}
