import { Modal } from '@roar/ui'
import { Button, Center } from '@roar/ui'
import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Modal> = {
  component: Modal,
  argTypes: {
    isOpen: { control: 'boolean' },
    isCentered: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Modal>

const ModalWithHooks = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [saveHandle, setSaveHandle] = useState('Here goes modal content')
  const toggleModal = () => {
    setIsOpen(!isOpen)
  }
  return (
    <Center>
      <Button onClick={toggleModal}> Open Modal</Button>
      <Modal
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        onSaveHandle={() => setSaveHandle('Save handler was called')}
        cancel="Cancel"
        save="Save"
      >
        {saveHandle}
      </Modal>
    </Center>
  )
}

export const Base: Story = {
  render: () => <ModalWithHooks />,
}
