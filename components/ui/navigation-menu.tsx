"use client"

/**
 * Navigation menu primitive.
 *
 * Adapted from shadcn/ui's `navigation-menu` (MIT, https://ui.shadcn.com/docs/components/navigation-menu),
 * built on Radix NavigationMenu from the already-installed `radix-ui` package. Motion uses `tw-animate-css`
 * (already imported in app/globals.css). Local changes: the viewport animates its width and height between
 * menus and content slides in from the side the pointer came from. Timing: enter 200 ms ease-out, exit
 * 150 ms ease-in (exits shorter than entrances). Radix opens after 200 ms of hover, so passing the pointer over
 * the header doesn't flash menus open. All motion is behind `motion-safe:`, so it only runs when the visitor
 * has not asked for reduced motion. No new dependency.
 */

import * as React from "react"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"
import { cva } from "class-variance-authority"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"

function NavigationMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn("relative z-50 flex max-w-max flex-1 items-center justify-center", className)}
      {...props}
    >
      {children}
      <NavigationMenuViewport />
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("group flex flex-1 list-none items-center justify-center gap-1", className)}
      {...props}
    />
  )
}

function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />
}

const navigationMenuTriggerStyle = cva(
  "group inline-flex min-h-11 w-max items-center justify-center gap-1 rounded-md px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-muted data-[state=open]:text-foreground motion-reduce:transition-none",
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), className)}
      {...props}
    >
      {children}
      <ChevronDownIcon
        className="relative top-px size-3.5 group-data-[state=open]:rotate-180 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-3 md:absolute md:w-auto",
        // Slide in from the side the pointer came from, then fade.
        // Only when the visitor hasn't asked for reduced motion (motion-safe), so nothing needs undoing.
        "motion-safe:data-[motion^=from-]:animate-in motion-safe:data-[motion^=to-]:animate-out motion-safe:data-[motion^=from-]:fade-in motion-safe:data-[motion^=to-]:fade-out",
        // Enter decelerates over 200 ms; exit accelerates over 150 ms, so it gets out of the way faster than it arrived.
        "data-[motion^=from-]:duration-200 data-[motion^=from-]:ease-out data-[motion^=to-]:duration-150 data-[motion^=to-]:ease-in",
        "motion-safe:data-[motion=from-end]:slide-in-from-right-12 motion-safe:data-[motion=from-start]:slide-in-from-left-12",
        "motion-safe:data-[motion=to-end]:slide-out-to-right-12 motion-safe:data-[motion=to-start]:slide-out-to-left-12",
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className="absolute top-full left-0 isolate z-50 flex justify-center">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-full origin-top overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-lg md:w-[var(--radix-navigation-menu-viewport-width)]",
          // Morph size between menus; zoom and fade on open and close.
          "motion-safe:transition-[width,height] duration-200 ease-out",
          // Open: 200 ms ease-out. Close: 150 ms ease-in, so the panel is gone ~300 ms after the pointer leaves
          // (Radix waits 150 ms before closing, so passing the pointer over the gap doesn't close it).
          "data-[state=closed]:duration-150 data-[state=closed]:ease-in",
          "motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in motion-safe:data-[state=open]:zoom-in-95",
          "motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out motion-safe:data-[state=closed]:zoom-out-95",
          className,
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "block min-h-11 rounded-md p-3 outline-none transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[active=true]:bg-muted motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
