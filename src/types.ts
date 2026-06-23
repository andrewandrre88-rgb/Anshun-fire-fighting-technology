/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  model: string;
  category: 'extinguishers' | 'suppression' | 'hydrants' | 'accessories';
  image: string;
  certification: string;
  specs: {
    agentType: string;
    capacity: string;
    dischargeRange: string;
    dischargeTime: string;
    workingPressure: string;
    temperatureRange: string;
    regulatoryApproval: string;
    cylinderMaterial: string;
  };
  description: string;
  detailedSpecsList: { label: string; value: string }[];
}

export interface FactoryStation {
  id: string;
  name: string;
  title: string;
  description: string;
  fullDetail: string;
  image: string;
  status: 'Operational' | 'Active' | 'Maintenance';
  robotCount: number;
  temperature: string;
  efficiency: string;
  metricLabel: string;
  metricValue: string;
}

export interface Certification {
  id: string;
  title: string;
  authority: string;
  code: string;
  description: string;
  standards: string[];
  testParameters: string[];
  status: string;
}

export interface QuoteRequest {
  facilityName: string;
  contactEmail: string;
  hazardType: 'server_room' | 'chemical_storage' | 'warehouse' | 'cnc_workshop' | 'electrical_substation';
  areaLength: number; // in meters
  areaWidth: number; // in meters
  areaHeight: number; // in meters
  additionalNotes?: string;
}

export interface QuoteResult {
  hazardClass: string;
  agentRecommended: string;
  requiredCylindersCount: number;
  nozzlesCount: number;
  totalAgentWeightKg: number;
  pipingSpec: string;
  standardsApplicable: string[];
  estimatedComplianceRating: string;
}

export interface Inquiry {
  id: string;
  productId?: string;
  productName: string;
  senderName: string;
  senderCompany: string;
  senderEmail: string;
  senderPhone: string;
  projectDetail: string;
  priority: 'High' | 'Standard';
  timestamp: string;
}
