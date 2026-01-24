import { getHostComponent, type HybridRef } from 'react-native-nitro-modules'
import PropTestConfig from '../nitrogen/generated/shared/json/PropTestConfig.json'
import type {
  PropTestProps,
  PropTestMethods,
} from './specs/prop-test.nitro'


export const PropTest = getHostComponent<PropTestProps, PropTestMethods>(
  'PropTest',
  () => PropTestConfig
)

export type PropTestRef = HybridRef<PropTestProps, PropTestMethods>
