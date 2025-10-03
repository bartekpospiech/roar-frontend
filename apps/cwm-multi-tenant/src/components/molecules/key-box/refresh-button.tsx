import { RefreshIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Button, Tooltip } from '@roar/ui'

export const RefreshButton = ({
  canGetExtendedInfo,
  onRefresh,
  isInitiating,
}: {
  canGetExtendedInfo: boolean
  onRefresh: () => void
  isInitiating: boolean
}) => {
  const { t } = useTranslation('keys')

  return (
    <>
      {canGetExtendedInfo ? (
        <Button
          variant="outline"
          size="md"
          onClick={onRefresh}
          loading={isInitiating}
          data-testid="get-key-status-button"
        >
          <RefreshIcon fill="primary.light" color="transparent" /> {t('get_key_status')}
        </Button>
      ) : (
        <Tooltip content={t('insert_c-key')} placement="bottom-start" showArrow>
          <Button variant="outline" size="md" data-testid="get-key-status-button" disabled>
            <RefreshIcon fill="gray" color="transparent" /> {t('get_key_status')}
          </Button>
        </Tooltip>
      )}
    </>
  )
}
