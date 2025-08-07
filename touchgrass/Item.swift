//
//  Item.swift
//  touchgrass
//
//  Created by Julia W on 07-08-2025.
//

import Foundation
import SwiftData

@Model
final class Item {
    var timestamp: Date
    
    init(timestamp: Date) {
        self.timestamp = timestamp
    }
}
