/**
 * Collapsible Component
 * 
 * A wrapper around Radix UI Collapsible for expandable/collapsible content.
 * Used for mobile-responsive layouts and progressive disclosure patterns.
 */

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"

const Collapsible = CollapsiblePrimitive.Root

const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger

const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
