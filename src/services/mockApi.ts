import { toast } from 'sonner';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const NetworkService = {
  async performAudit() {
    const id = toast.loading('Initiating decentralized audit...');
    await delay(2000);
    toast.success('Audit complete: 24,201 blocks verified with 0 discrepancies.', { id });
  },

  async exportData(type: string) {
    toast.info(`Generating ${type}...`);
    await delay(1500);
    
    // Generate dummy data based on type
    const data = {
      report_id: `REP-${Math.floor(Math.random() * 10000)}`,
      timestamp: new Date().toISOString(),
      system_status: 'OPTIMAL',
      node_count: 256,
      security_tier: 'Enterprise'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `PrismOps_${type.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    toast.success(`${type} generated and downloaded.`);
  },

  async syncNetwork() {
    const id = toast.loading('Synchronizing neural weights...');
    await delay(1800);
    toast.success('Network synchronized across 256 global nodes.', { id });
  },

  async authorizeAction(action: string) {
    const id = toast.loading(`Authorizing: ${action}...`);
    await delay(1200);
    toast.success(`Action Authorized: ${action} protocol active.`, { id });
  },

  async registerShipment(data: any) {
    const id = toast.loading('Registering asset with blockchain nodes...');
    await delay(2000);
    toast.success(`Asset ${data.id} registered and tracking active.`, { id });
    return { ...data, status: 'In Transit', progress: 0, temp: 21.0, hum: 40 };
  },

  async updateConfig(key: string, value: any) {
    toast.success(`System parameter '${key}' updated to ${value}.`);
  }
};
