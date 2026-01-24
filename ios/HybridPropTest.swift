//
//  HybridPropTest.swift
//  Pods
//
//  Created by orfeasz on 1/24/2026.
//

import Foundation
import UIKit

class HybridPropTest : HybridPropTestSpec {
  // UIView
  var view: UIView = UIView()

  override init() {
    super.init()
    view.backgroundColor = .blue
  }

  // Props
  var isRed: Bool? {
    didSet {
      if let isRed = isRed {
        view.backgroundColor = isRed ? .red : .black
      } else {
        view.backgroundColor = .blue
      }
    }
  }
}
