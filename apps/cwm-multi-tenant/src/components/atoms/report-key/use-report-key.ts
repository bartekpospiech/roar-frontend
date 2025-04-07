import { Status } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { useState } from 'react'

import { useReportKeyFound } from '@/hooks/use-keys'

import { ReportKey, reportKeyOptions } from './report-key.schema'

export const useReportKey = ({
  uuid,
  ifMatch,
  status,
  onSuccess,
  onError,
  onRevalidate,
}: {
  uuid: string
  ifMatch: string
  status: Status
  onSuccess: () => void
  onError: () => void
  onRevalidate: () => void
}) => {
  const { t } = useTranslation('keys')
  const [selectedOption, setSelectedOption] = useState<null | ReportKey>(null)
  const { handleReportKeyFound, isPending: isReportKeyFoundPending } = useReportKeyFound({
    uuid,
    ifMatch,
    onSuccess,
    onError,
    onRevalidate,
  })

  const options = (() => {
    switch (status) {
      case 'HANDED_OUT':
      case 'IN_STOCK':
        return reportKeyOptions(t).filter(({ value }) => value === ReportKey.BROKEN || value === ReportKey.LOST)
      case 'BROKEN':
        return reportKeyOptions(t).filter(({ value }) => value === ReportKey.OPERATIONAL)
      case 'LOST':
        return reportKeyOptions(t).filter(({ value }) => value === ReportKey.FOUND)
    }
  })()

  const handleSelect = (reportKey: string) => {
    switch (reportKey) {
      case ReportKey.FOUND:
        return setSelectedOption(ReportKey.FOUND)
      case ReportKey.LOST:
        return setSelectedOption(ReportKey.LOST)
      case ReportKey.BROKEN:
        return setSelectedOption(ReportKey.BROKEN)
      case ReportKey.OPERATIONAL:
        return setSelectedOption(ReportKey.OPERATIONAL)
    }
  }

  const handleConfirm = () => {
    switch (selectedOption) {
      case ReportKey.FOUND:
        return handleReportKeyFound()
    }
  }

  const isPending = isReportKeyFoundPending

  return {
    options,
    selectedOption,
    handleSelect,
    handleConfirm,
    isPending,
  }
}
