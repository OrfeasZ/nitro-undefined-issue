import type {
  HybridView,
  HybridViewProps,
  HybridViewMethods,
} from 'react-native-nitro-modules'

export interface PropTestProps extends HybridViewProps {
  isRed?: boolean
}

export interface PropTestMethods extends HybridViewMethods { }

export type PropTest = HybridView<PropTestProps, PropTestMethods, { ios: 'swift', android: 'kotlin' }>