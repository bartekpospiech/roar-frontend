import { useTranslation } from '@roar/locales'
import {
  Card,
  Checkbox,
  Drawer,
  Flex,
  Stack,
  Text,
  useCheckboxGroup,
  UseCheckboxGroupProps,
  useDisclosure,
} from '@roar/ui'
import { MouseEvent } from 'react'

import {
  DataChangeNotificationsForm,
  RemoteUpdateNotificationsForm,
  WallPDOfflineNotificationsForm,
} from '@/components'

export const NotificationsEdit = (): React.JSX.Element => {
  const { open: remoteUpdateIsOpen, onOpen: onRemoteUpdateOpen, onClose: onRemoteUpdateClose } = useDisclosure()
  const { open: dataChangeIsOpen, onOpen: onDataChangeOpen, onClose: onDataChangeClose } = useDisclosure()
  const { open: wallPdOfflineIsOpen, onOpen: onWallPdOfflineOpen, onClose: onWallPdOfflineClose } = useDisclosure()
  const { t } = useTranslation('settings')
  const { value, getItemProps, setValue } = useCheckboxGroup<UseCheckboxGroupProps>({})

  const onRemoteUpdateLabelClick = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault()
    e.stopPropagation()

    onRemoteUpdateOpen()
  }

  const onDataChangeLabelClick = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault()
    e.stopPropagation()

    onDataChangeOpen()
  }

  const onWallPdOfflineLabelClick = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault()
    e.stopPropagation()

    onWallPdOfflineOpen()
  }

  return (
    <>
      <Card height="auto">
        <Stack gap={6} w={['100%', '100%', '100%', '60%', '60%']}>
          <Flex align="center" justify="space-between">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.user_messaging')}
            </Text>
            <Checkbox
              label={
                <Text visibility="hidden" pointerEvents="none" appearance="none">
                  {t('configure')}
                </Text>
              }
              size="lg"
              isIndeterminate={value.length >= 1 && value.length !== 3}
              isChecked={value.length === 3}
              onChange={() => setValue(value.length !== 3 ? ['1', '2', '3'] : [])}
            />
          </Flex>
          <Flex align="center" justify="space-between">
            <Text fontSize="sm">{t('system_settings.emails_after_remote_update')}</Text>
            <Checkbox
              label={
                <Text
                  color="text.muted"
                  transition="ease-in-out 0.3s"
                  _hover={{ color: 'blackAlpha.800' }}
                  onClick={onRemoteUpdateLabelClick}
                >
                  {t('configure')}
                </Text>
              }
              size="lg"
              {...getItemProps({ value: '1' })}
            />
          </Flex>
          <Flex align="center" justify="space-between">
            <Text fontSize="sm">{t('system_settings.email_after_data_change')}</Text>
            <Checkbox
              label={
                <Text
                  color="text.muted"
                  transition="ease-in-out 0.3s"
                  _hover={{ color: 'blackAlpha.800' }}
                  onClick={onDataChangeLabelClick}
                >
                  {t('configure')}
                </Text>
              }
              size="lg"
              {...getItemProps({ value: '2' })}
            />
          </Flex>
          <Flex align="center" justify="space-between">
            <Text fontSize="sm">{t('system_settings.email_after_wall_pd_ofline')}</Text>
            <Checkbox
              label={
                <Text
                  color="text.muted"
                  transition="ease-in-out 0.3s"
                  _hover={{ color: 'blackAlpha.800' }}
                  onClick={onWallPdOfflineLabelClick}
                >
                  {t('configure')}
                </Text>
              }
              size="lg"
              {...getItemProps({ value: '3' })}
            />
          </Flex>
        </Stack>
      </Card>

      <Drawer
        id="remoteUpdateDrawer"
        open={remoteUpdateIsOpen}
        onClose={onRemoteUpdateClose}
        size="md"
        header={t('system_settings.emails_after_remote_update')}
      >
        <RemoteUpdateNotificationsForm />
      </Drawer>

      <Drawer
        id="dataChangeDrawer"
        open={dataChangeIsOpen}
        onClose={onDataChangeClose}
        size="md"
        header={t('system_settings.email_after_data_change')}
      >
        <DataChangeNotificationsForm />
      </Drawer>

      <Drawer
        id="wallPdOfflineDrawer"
        open={wallPdOfflineIsOpen}
        onClose={onWallPdOfflineClose}
        size="md"
        header={t('system_settings.email_after_wall_pd_ofline')}
      >
        <WallPDOfflineNotificationsForm />
      </Drawer>
    </>
  )
}
