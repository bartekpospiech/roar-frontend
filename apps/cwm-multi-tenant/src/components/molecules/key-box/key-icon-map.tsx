import {
  CKeyBlIcon,
  CKeyIcon,
  CKeyMasterBlIcon,
  CKeyMasterIcon,
  KeyDynamicBlIcon,
  KeyDynamicIcon,
  KeyNormalBlIcon,
  KeyNormalIcon,
  KeyQuartzBlIcon,
  KeyQuartzIcon,
} from '@roar/icons'

export const KEY_ICON_MAP: {
  [key: string]: JSX.Element
} = {
  CKey: <CKeyIcon color="transparent" />,
  CKeyBl: <CKeyBlIcon color="transparent" mt={2} w={10} h={10} />,
  CKeyMaster: <CKeyMasterIcon color="transparent" w={8} h={8} />,
  CKeyMasterBl: <CKeyMasterBlIcon color="transparent" mt={2} w={10} h={10} />,
  KeyDynamicBl: <KeyDynamicBlIcon color="transparent" mt={2} w={10} h={10} />,
  KeyDynamic: <KeyDynamicIcon color="transparent" />,
  KeyQuartzBl: <KeyQuartzBlIcon color="transparent" mt={2} w={10} h={10} />,
  KeyQuartz: <KeyQuartzIcon color="transparent" />,
  KeyNormalBl: <KeyNormalBlIcon color="transparent" mt={2} w={10} h={10} />,
  KeyNormal: <KeyNormalIcon color="transparent" />,
}
