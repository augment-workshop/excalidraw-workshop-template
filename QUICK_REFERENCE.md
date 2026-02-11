# Quick Reference - Code Locations

## Type Definitions
```
packages/excalidraw/types.ts
  Line 70-90:   Collaborator type
  Line 92-109:  CollaboratorPointer type
  Line 68:      SocketId type
  Line 416:     AppState.collaborators property
  Line 644:     SceneData.collaborators property
```

## Components to Reuse
```
packages/excalidraw/components/Avatar.tsx
  - Reusable avatar component
  - Props: color, onClick, name, src, className
  - Handles image fallback to initials

packages/excalidraw/components/UserList.tsx
  - Reference for collaborator list patterns
  - Deduplication logic
  - Filtering and search
  - Responsive avatar display

packages/excalidraw/components/Island.tsx
  - Container component with styling
  - Props: children, padding, className, style

packages/excalidraw/components/Button.tsx
  - Generic button component
  - Props: onSelect, selected, children, className
```

## Sidebar System
```
packages/excalidraw/components/Sidebar/Sidebar.tsx
  - Main sidebar container
  - Props: name, children, onDock, docked, className

packages/excalidraw/components/Sidebar/SidebarTabs.tsx
  - Tab container

packages/excalidraw/components/Sidebar/SidebarTab.tsx
  - Individual tab

packages/excalidraw/components/Sidebar/SidebarTabTrigger.tsx
  - Tab trigger button

packages/excalidraw/components/Sidebar/SidebarHeader.tsx
  - Sidebar header
```

## Utilities & Helpers
```
packages/excalidraw/clients.ts
  Line 30-44:   getClientColor() - generates color for collaborator
  Line 49-55:   getNameInitial() - gets first character of name
  Line 57-262:  renderRemoteCursors() - renders remote cursors

packages/excalidraw/cursor.ts
  - Cursor utilities
  - Laser pointer SVG definitions
```

## Actions
```
packages/excalidraw/actions/actionNavigate.tsx
  Line 21-145:  actionGoToCollaborator - follow action
  Line 59-145:  PanelComponent - avatar rendering

packages/excalidraw/actions/types.ts
  - Action type definitions
```

## Styling References
```
packages/excalidraw/css/variables.module.scss
  Line 174-198:  @mixin avatarStyles
  Line 1-50:     CSS variables and color definitions

packages/excalidraw/components/Avatar.scss
  - Avatar styling

packages/excalidraw/components/UserList.scss
  - UserList styling with status indicators

packages/excalidraw/components/Sidebar/Sidebar.scss
  - Sidebar styling

packages/excalidraw/components/FollowMode/FollowMode.scss
  - Follow mode badge styling
```

## State Management
```
packages/excalidraw/context/ui-appState.ts
  - useUIAppState() hook

packages/excalidraw/components/App.tsx
  - useExcalidrawSetAppState() hook
  - useExcalidrawActionManager() hook

packages/excalidraw/editor-jotai.ts
  - Jotai atoms for global state

excalidraw-app/app-jotai.ts
  - App-level atoms
```

## Collaboration System
```
excalidraw-app/collab/Collab.tsx
  Line 1-100:   Imports and setup
  - WebSocket handling
  - Collaborator updates
  - Real-time synchronization

excalidraw-app/collab/Portal.tsx
  - Collaboration UI portal

excalidraw-app/share/ShareDialog.tsx
  - Share dialog component
  - Room link management
```

## Follow Mode
```
packages/excalidraw/components/FollowMode/FollowMode.tsx
  - Follow mode badge component
  - Props: width, height, userToFollow, onDisconnect

packages/excalidraw/components/FollowMode/FollowMode.scss
  - Follow mode styling
```

## Key Hooks & Functions
```
useUIAppState()
  - Access current app state
  - Location: packages/excalidraw/context/ui-appState.ts

useExcalidrawSetAppState()
  - Update app state
  - Location: packages/excalidraw/components/App.tsx

useExcalidrawActionManager()
  - Access action manager
  - Location: packages/excalidraw/components/App.tsx

getClientColor(socketId, collaborator)
  - Generate color for collaborator
  - Location: packages/excalidraw/clients.ts:30

getNameInitial(name)
  - Get first character of name
  - Location: packages/excalidraw/clients.ts:49
```

## CSS Variables to Use
```
Colors:
  --color-primary
  --color-primary-hover
  --color-primary-darker
  --color-gray-*
  --color-danger

Sizing:
  --avatar-size (default: 1.5rem)
  --lg-button-size
  --space-factor

Spacing:
  --avatarList-gap
  --userList-padding

Styling:
  --island-bg-color
  --shadow-island
  --sidebar-bg-color
  --sidebar-border-color
```

## Testing Patterns
```
packages/excalidraw/components/UserList.tsx
  - Has test file: UserList.test.tsx (if exists)

packages/excalidraw/components/Sidebar/Sidebar.test.tsx
  - Sidebar testing patterns

packages/excalidraw/tests/
  - Test utilities and helpers
```

## Localization
```
packages/excalidraw/locales/en.json
  - English translations

packages/excalidraw/i18n.ts
  - i18n setup and t() function
```

## Key AppState Properties
```
appState.collaborators: Map<SocketId, Collaborator>
appState.userToFollow: { socketId, username } | null
appState.openSidebar: string | null
appState.width: number
appState.theme: "light" | "dark"
```

## Key Collaborator Properties
```
collaborator.username: string | null
collaborator.avatarUrl: string (optional)
collaborator.color: { background, stroke }
collaborator.pointer: { x, y, tool, renderCursor, laserColor }
collaborator.isInCall: boolean
collaborator.isSpeaking: boolean
collaborator.isMuted: boolean
collaborator.isCurrentUser: boolean
collaborator.userState: UserIdleState
collaborator.id: string (user id)
collaborator.socketId: SocketId
```

