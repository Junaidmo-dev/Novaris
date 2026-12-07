/**
 * Review internal facts here before publishing company profile changes.
 * Null and unverified procurement fields must remain unpublished until confirmed.
 */
export const companyProfile = {
  name: 'Novaris Consulting Group',
  contactEmail: 'info@novarisconsultinggroup.us',
  procurement: {
    legalBusinessName: null,
    uei: null,
    cageCode: null,
    naicsCodes: [] as string[],
    samRegistration: null,
    ownershipStatus: null,
    certifications: [] as string[],
    contractVehicles: [] as string[],
  },
}

export type CapabilityStatus = 'verified' | 'delivery-ready' | 'proposed' | 'unverified'
export const capabilityMatrix: { category: string; technologies: { name: string; status: CapabilityStatus }[] }[] = [
  { category: 'Frontend engineering', technologies: [{ name: 'React', status: 'proposed' }, { name: 'Next.js', status: 'proposed' }, { name: 'TypeScript', status: 'proposed' }] },
  { category: 'Backend engineering', technologies: [{ name: 'Node.js', status: 'proposed' }, { name: 'Python', status: 'verified' }, { name: 'FastAPI', status: 'proposed' }] },
  { category: 'Content management', technologies: [{ name: 'Payload CMS', status: 'proposed' }, { name: 'Drupal', status: 'proposed' }] },
  { category: 'Data engineering', technologies: [{ name: 'Azure Data Factory', status: 'verified' }, { name: 'Databricks', status: 'verified' }, { name: 'Microsoft Fabric', status: 'verified' }] },
  { category: 'Databases', technologies: [{ name: 'SQL', status: 'verified' }, { name: 'PostgreSQL', status: 'proposed' }] },
  { category: 'Business intelligence', technologies: [{ name: 'Power BI', status: 'verified' }, { name: 'SAP BW', status: 'verified' }, { name: 'SAP BusinessObjects', status: 'proposed' }] },
  { category: 'Artificial intelligence', technologies: [{ name: 'Retrieval-augmented generation', status: 'proposed' }, { name: 'Document intelligence', status: 'proposed' }, { name: 'Workflow automation', status: 'delivery-ready' }] },
  { category: 'Cloud infrastructure', technologies: [{ name: 'Microsoft Azure', status: 'verified' }, { name: 'Amazon Web Services', status: 'proposed' }] },
  { category: 'Security architecture', technologies: [{ name: 'Identity and access', status: 'delivery-ready' }, { name: 'Environment separation', status: 'delivery-ready' }, { name: 'Data protection', status: 'delivery-ready' }] },
  { category: 'DevOps', technologies: [{ name: 'Deployment automation', status: 'delivery-ready' }, { name: 'Monitoring', status: 'delivery-ready' }, { name: 'Recovery planning', status: 'delivery-ready' }] },
  { category: 'Accessibility and quality assurance', technologies: [{ name: 'Semantic HTML', status: 'delivery-ready' }, { name: 'Keyboard testing', status: 'delivery-ready' }, { name: 'Manual and automated validation', status: 'delivery-ready' }] },
  { category: 'Enterprise applications', technologies: [{ name: 'SAP ECC', status: 'verified' }, { name: 'SAP S/4HANA', status: 'verified' }, { name: 'SAP Data Services', status: 'verified' }] },
]
