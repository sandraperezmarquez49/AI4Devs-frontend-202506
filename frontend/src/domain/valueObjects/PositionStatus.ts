export enum PositionStatus {
  OPEN = 'Abierto',
  FILLED = 'Lleno',
  CLOSED = 'Cerrado',
  DRAFT = 'Borrador'
}

export const getStatusColor = (status: PositionStatus): string => {
  switch (status) {
    case PositionStatus.OPEN:
      return 'bg-warning';
    case PositionStatus.FILLED:
      return 'bg-success';
    case PositionStatus.CLOSED:
      return 'bg-danger';
    case PositionStatus.DRAFT:
      return 'bg-secondary';
    default:
      return 'bg-secondary';
  }
};
