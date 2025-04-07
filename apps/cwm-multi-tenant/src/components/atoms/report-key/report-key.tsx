import { Status } from '@roar/api'
import { ChevronDownIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Flex, Heading, Menu, Modal, Text } from '@roar/ui'
import { useState } from 'react'

import { requiredPermissions } from '@/app/routes'

import { ProtectedComponent } from '../protected-component/protected-component'

import { reportKeyDialogMap } from './report-key.schema'
import { useReportKey } from './use-report-key'

type ReportKeyProps = {
  uuid: string
  ifMatch: string
  status: Status
  onRevalidate: () => void
}

export const ReportKey = ({ uuid, ifMatch, status, onRevalidate }: ReportKeyProps) => {
  const { t } = useTranslation('keys')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { options, handleSelect, handleConfirm, selectedOption, isPending } = useReportKey({
    uuid,
    ifMatch,
    status,
    onSuccess: () => (setIsModalOpen(false), onRevalidate()),
    onError: () => {},
    onRevalidate,
  })

  const { title, description } = selectedOption ? reportKeyDialogMap(t)[selectedOption] : {}

  return (
    <>
      <ProtectedComponent requiredPermissions={requiredPermissions.REPORT_KEY}>
        <Menu
          options={options}
          iconMr={2}
          closeOnSelect={true}
          isLazy
          menuButton
          type="radio"
          onChange={value => (handleSelect(value as string), setIsModalOpen(true))}
        >
          {t('report_key')}
          <ChevronDownIcon ml={2} mt={0.5} fill="primary.light" w={5} h={5} />
        </Menu>
      </ProtectedComponent>
      <Modal
        onClose={() => setIsModalOpen(false)}
        onSaveHandle={handleConfirm}
        isOpen={isModalOpen}
        isCentered
        size="lg"
        cancel={t('cancel')}
        save={t('report')}
        saveDisabled={false}
        loading={isPending}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {title}
          </Heading>
          <Text mb={5}>{description}</Text>
        </Flex>
      </Modal>
    </>
  )
}
