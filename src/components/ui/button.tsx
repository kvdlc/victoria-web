import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '~/lib/utils'

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-victoria-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        teal: 'bg-victoria-teal text-white shadow-lg shadow-victoria-teal/25 hover:bg-victoria-teal-oscuro hover:shadow-victoria-teal/35 active:translate-y-px',
        noche:
          'bg-victoria-noche text-white shadow-lg shadow-victoria-noche/20 hover:bg-victoria-noche-suave active:translate-y-px',
        contorno:
          'border border-victoria-teal/35 bg-white/70 text-victoria-noche hover:border-victoria-teal hover:bg-victoria-teal/5',
        blanco:
          'bg-white text-victoria-noche shadow-lg shadow-black/10 hover:bg-victoria-teal-suave',
        outlineBlanco: 'border border-white/50 text-white hover:bg-white/10',
        wa: 'bg-wa text-white shadow-lg shadow-wa/25 hover:bg-wa/90',
        fantasma: 'text-victoria-teal hover:bg-victoria-teal/10',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'teal',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
