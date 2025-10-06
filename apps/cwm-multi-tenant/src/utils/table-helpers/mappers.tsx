import {
  CogWheelIcon,
  RefreshIcon,
  StatusApprovalIcon,
  StatusCanceledIcon,
  StatusFinishedIcon,
  StatusOverflowIcon,
} from '@roar/icons'

export const JobStatusIconMap: Record<string, React.JSX.Element | null> = {
  CREATED: <CogWheelIcon fill="primary.light" color="transparent" />,
  STARTED: <CogWheelIcon fill="transparent" color="primary.light" />,
  DONE: <StatusFinishedIcon color="transparent" />,
  FAILED: <StatusCanceledIcon color="transparent" />,
  CANCELLED: <StatusCanceledIcon color="transparent" />,
  PENDING_APPROVAL: <StatusApprovalIcon color="transparent" />,
  PENDING_CANCEL: <StatusCanceledIcon color="transparent" />,
  REJECTED: <StatusCanceledIcon color="transparent" />,
  REPLACED: <RefreshIcon fill="primary.light" color="transparent" w={6} h={6} />,
  OVERFLOWED: <StatusOverflowIcon color="transparent" />,
}
