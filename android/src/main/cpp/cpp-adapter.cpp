#include <jni.h>
#include "PropTestOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::proptest::initialize(vm);
}
