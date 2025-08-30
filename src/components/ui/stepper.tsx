import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface StepperStep {
  title: string;
  description: string;
  completed?: boolean;
}

interface StepperProps {
  steps: StepperStep[];
  className?: string;
}

const Stepper: React.FC<StepperProps> = ({ steps, className }) => {
  return (
    <div className={cn('space-y-6', className)}>
      {steps.map((step, index) => (
        <div key={index} className="relative">
          <div className="flex items-start space-x-4">
            {/* Step Number/Icon */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-accent/10 border-2 border-accent rounded-full flex items-center justify-center">
                {step.completed ? (
                  <CheckCircle size={20} className="text-accent" />
                ) : (
                  <span className="text-accent font-semibold text-lg">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                )}
              </div>
            </div>

            {/* Step Content */}
            <div className="flex-grow pt-1">
              <h4 className="font-montserrat font-semibold text-foreground mb-2">
                {step.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>

          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div className="absolute left-6 top-12 w-0.5 h-6 bg-accent/30"></div>
          )}

          {/* Arrow for flow indication */}
          {index < steps.length - 1 && (
            <div className="hidden md:flex absolute -right-4 top-6 text-accent/60">
              <ArrowRight size={16} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;