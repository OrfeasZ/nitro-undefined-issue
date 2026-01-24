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

  // Props
  var isRed: Bool = false {
    didSet {
      view.backgroundColor = isRed ? .red : .black
    }
  }
}
