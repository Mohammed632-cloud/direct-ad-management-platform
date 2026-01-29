import React from 'react'
import { Progress } from '@/shared/components/ui/progress'

export interface Step {
  id: string
  title: string
  description: string
}

interface WizardProgressIndicatorProps {
  steps: Step[]
  currentStep: number
  onStepChange?: (stepIndex: number) => void
}

export const WizardProgressIndicator: React.FC<WizardProgressIndicatorProps> = ({
  steps,
  currentStep,
  onStepChange
}) => {
  return (
    <div className="max-w-6xl mx-auto mb-8">
      <div className="flex items-start justify-between mb-6 relative">
        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isCompleted = index < currentStep
          const isClickable = index <= currentStep

          return (
            <div
              key={step.id}
              className={`flex flex-col items-center flex-1 ${isClickable ? 'cursor-pointer' : 'cursor-default'} px-2`}
              onClick={() => isClickable && onStepChange?.(index)}
            >
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center text-lg font-medium border-2 mb-3 transition-colors relative z-10
                ${isCompleted ? 'bg-green-500 border-green-500 text-white' :
                  isActive ? 'bg-ocean-500 border-ocean-500 text-white' :
                  'bg-white border-gray-300 text-gray-500'}
              `}>
                {isCompleted ? '✓' : index + 1}
              </div>
              <div className="text-center max-w-[140px]">
                <div className={`text-sm font-medium mb-1 ${isActive ? 'text-ocean-600' : 'text-gray-500'}`}>
                  {step.title}
                </div>
                <p className="text-xs text-gray-400 leading-tight">{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      <Progress value={((currentStep + 1) / steps.length) * 100} className="h-3" />
    </div>
  )
}

export default WizardProgressIndicator


