# File Reference - Quick Lookup

## Core Type Definitions
| File | Purpose | Key Exports |
|------|---------|-------------|
| `packages/excalidraw/types.ts` | Type definitions | `Collaborator`, `CollaboratorPointer`, `SocketId`, `AppState` |
| `packages/excalidraw/clients.ts` | Collaborator utilities | `getClientColor()`, `getNameInitial()`, `renderRemoteCursors()` |

## UI Components - Collaborators
| File | Purpose | Key Exports |
|------|---------|-------------|
| `packages/excalidraw/components/Avatar.tsx` | Avatar display | `Avatar` component |
| `packages/excalidraw/components/UserList.tsx` | Collaborator list | `UserList` component, `GoToCollaboratorComponentProps` |
| `packages/excalidraw/components/FollowMode/FollowMode.tsx` | Follow mode badge | `FollowMode` component |
| `packages/excalidraw/components/live-collaboration/LiveCollaborationTrigger.tsx` | Share button | `LiveCollaborationTrigger` component |

## UI Components - Sidebar System
| File | Purpose | Key Exports |
|------|---------|-------------|
| `packages/excalidraw/components/Sidebar/Sidebar.tsx` | Main sidebar container | `Sidebar`, `SidebarInner`, `isSidebarDockedAtom` |
| `packages/excalidraw/components/Sidebar/SidebarTabs.tsx` | Tab container | `SidebarTabs` component |
| `packages/excalidraw/components/Sidebar/SidebarTab.tsx` | Individual tab | `SidebarTab` component |
| `packages/excalidraw/components/Sidebar/SidebarTabTrigger.tsx` | Tab trigger button | `SidebarTabTrigger` component |
| `packages/excalidraw/components/Sidebar/SidebarHeader.tsx` | Sidebar header | `SidebarHeader` component |

## UI Components - Utilities
| File | Purpose | Key Exports |
|------|---------|-------------|
| `packages/excalidraw/components/Island.tsx` | Container with styling | `Island` component |
| `packages/excalidraw/components/Button.tsx` | Generic button | `Button` component |
| `packages/excalidraw/components/Tooltip.tsx` | Tooltip wrapper | `Tooltip` component |
| `packages/excalidraw/components/Popover.tsx` | Popover container | Popover components (Radix UI) |

## Styling
| File | Purpose | Key Content |
|------|---------|-------------|
| `packages/excalidraw/css/variables.module.scss` | CSS variables & mixins | `avatarStyles`, `outlineButtonStyles`, color/spacing vars |
| `packages/excalidraw/components/Avatar.scss` | Avatar styling | Avatar-specific styles |
| `packages/excalidraw/components/UserList.scss` | UserList styling | List layout, status indicators, animations |
| `packages/excalidraw/components/Sidebar/Sidebar.scss` | Sidebar styling | Sidebar layout, header, tabs |
| `packages/excalidraw/components/FollowMode/FollowMode.scss` | Follow mode styling | Badge positioning, colors |

## Actions
| File | Purpose | Key Exports |
|------|---------|-------------|
| `packages/excalidraw/actions/actionNavigate.tsx` | Navigation actions | `actionGoToCollaborator` |
| `packages/excalidraw/actions/types.ts` | Action type definitions | Action name types |
| `packages/excalidraw/actions/manager.tsx` | Action manager | `ActionManager` class |

## Collaboration System
| File | Purpose | Key Content |
|------|---------|-------------|
| `excalidraw-app/collab/Collab.tsx` | Main collab logic | WebSocket handling, collaborator updates |
| `excalidraw-app/collab/Portal.tsx` | Portal component | Collaboration UI portal |
| `excalidraw-app/share/ShareDialog.tsx` | Share dialog | Room link, QR code |
| `excalidraw-app/share/QRCode.tsx` | QR code generation | QR code component |

## State Management
| File | Purpose | Key Content |
|------|---------|-------------|
| `packages/excalidraw/context/ui-appState.ts` | App state context | `useUIAppState()` hook |
| `packages/excalidraw/editor-jotai.ts` | Jotai atoms | Global state atoms |
| `excalidraw-app/app-jotai.ts` | App-level atoms | App-specific atoms |

## Hooks
| File | Purpose | Key Exports |
|------|---------|-------------|
| `packages/excalidraw/hooks/useOutsideClick.ts` | Click outside detection | `useOutsideClick` hook |
| `packages/excalidraw/hooks/useStableCallback.ts` | Stable callback | `useStableCallback` hook |
| `packages/excalidraw/hooks/useTransition.ts` | Transition effects | `useTransition` hook |

## Cursor Handling
| File | Purpose | Key Content |
|------|---------|-------------|
| `packages/excalidraw/cursor.ts` | Cursor utilities | `setCursor()`, `setEraserCursor()`, laser pointer SVG |
| `packages/excalidraw/clients.ts` | Cursor rendering | `renderRemoteCursors()` function |

## Localization
| File | Purpose | Key Content |
|------|---------|-------------|
| `packages/excalidraw/locales/en.json` | English strings | UI text translations |
| `packages/excalidraw/i18n.ts` | i18n utilities | `t()` function, translation setup |

## Testing
| File | Purpose | Key Content |
|------|---------|-------------|
| `packages/excalidraw/components/UserList.tsx` | Has tests | `.test.tsx` file exists |
| `packages/excalidraw/components/Sidebar/Sidebar.test.tsx` | Sidebar tests | Test patterns |

