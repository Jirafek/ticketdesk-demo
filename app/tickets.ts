export const statuses = ['Open', 'In progress', 'Resolved'] as const;
export const priorities = ['Urgent', 'High', 'Normal', 'Low'] as const;
export type Status = typeof statuses[number];
export type Priority = typeof priorities[number];
export type Ticket = {
  id: string;
  subject: string;
  account: string;
  category: string;
  priority: Priority;
  status: Status;
  updated: string;
  initials: string;
};
export const tickets: readonly Ticket[] = [
  {id:'TD-108',subject:'Unable to export monthly report',account:'Birch & Field',category:'Reporting',priority:'Urgent',status:'Open',updated:'Jun 16',initials:'BF'},
  {id:'TD-107',subject:'Invite link expires immediately',account:'Northline Studio',category:'Access',priority:'High',status:'In progress',updated:'Jun 16',initials:'NS'},
  {id:'TD-106',subject:'Invoice shows duplicate seat',account:'Paperplane',category:'Billing',priority:'High',status:'Open',updated:'Jun 15',initials:'PP'},
  {id:'TD-105',subject:'Add a second workspace admin',account:'Atlas Works',category:'Access',priority:'Normal',status:'Open',updated:'Jun 15',initials:'AW'},
  {id:'TD-104',subject:'Webhook deliveries are delayed',account:'Tern Labs',category:'Integrations',priority:'Urgent',status:'In progress',updated:'Jun 14',initials:'TL'},
  {id:'TD-103',subject:'Update billing address',account:'Marble & Co.',category:'Billing',priority:'Low',status:'Resolved',updated:'Jun 14',initials:'MC'},
  {id:'TD-102',subject:'Filter saved reports by project',account:'Fieldhouse',category:'Reporting',priority:'Normal',status:'Open',updated:'Jun 13',initials:'FH'},
  {id:'TD-101',subject:'Restore a removed team member',account:'Woven Studio',category:'Access',priority:'Normal',status:'Resolved',updated:'Jun 12',initials:'WS'},
];
