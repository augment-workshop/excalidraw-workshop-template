# Architecture Overview - Collaborator Panel

## Data Flow

```
WebSocket (Collab.tsx)
    ↓
appState.collaborators: Map<SocketId, Collaborator>
    ↓
CollaboratorPanel Component
    ├── CollaboratorList
    │   └── CollaboratorItem[] (for each collaborator)
    │       ├── Avatar (color from getClientColor)
    │       ├── Username (from collaborator.username)
    │       ├── StatusIndicators
    │       │   ├── In-call icon
    │       │   ├── Speaking indicator
    │       │   └── Muted icon
    │       └── Action Buttons
    │           └── Follow button (triggers goToCollaborator action)
    └── EmptyState (when no collaborators)
```

## Component Hierarchy

```
Sidebar (existing)
├── SidebarHeader
├── SidebarTabs
│   ├── SidebarTab (existing tabs)
│   └── SidebarTab (NEW: Collaborators)
│       └── CollaboratorPanel (NEW)
│           ├── CollaboratorList (NEW)
│           │   ├── CollaboratorItem (NEW)
│           │   │   ├── Avatar (existing)
│           │   │   ├── Username
│           │   │   ├── StatusIndicators (NEW)
│           │   │   └── FollowButton (NEW)
│           │   └── EmptyState (NEW)
│           └── SearchBar (optional)
└── SidebarTrigger
```

## State Management

```
appState (global)
├── collaborators: Map<SocketId, Collaborator>
│   └── Collaborator
│       ├── username: string
│       ├── avatarUrl?: string
│       ├── color: { background, stroke }
│       ├── pointer?: { x, y, tool }
│       ├── isInCall?: boolean
│       ├── isSpeaking?: boolean
│       ├── isMuted?: boolean
│       ├── isCurrentUser?: boolean
│       └── userState?: UserIdleState
├── userToFollow?: { socketId, username }
├── openSidebar?: string (e.g., "collaborators")
└── ...other state
```

## Styling Architecture

```
CSS Variables (theme-aware)
├── Colors
│   ├── --color-primary
│   ├── --color-primary-hover
│   ├── --color-gray-*
│   └── --color-danger
├── Sizing
│   ├── --avatar-size
│   ├── --space-factor
│   └── --lg-button-size
├── Spacing
│   ├── --avatarList-gap
│   └── --userList-padding
└── Shadows & Borders
    ├── --shadow-island
    └── --sidebar-border-color

SCSS Mixins
├── @mixin avatarStyles
├── @mixin outlineButtonStyles
└── @mixin buttonHoverStyles

BEM Naming
├── .CollaboratorPanel
├── .CollaboratorPanel__list
├── .CollaboratorPanel__item
├── .CollaboratorPanel__item--current-user
├── .CollaboratorPanel__item--being-followed
├── .CollaboratorPanel__avatar
├── .CollaboratorPanel__username
├── .CollaboratorPanel__status-icons
└── .CollaboratorPanel__follow-button
```

## Integration Points

```
CollaboratorPanel
├── Uses: Avatar component
├── Uses: getClientColor() utility
├── Uses: getNameInitial() utility
├── Triggers: goToCollaborator action
├── Reads: appState.collaborators
├── Reads: appState.userToFollow
├── Updates: appState.openSidebar
├── Updates: appState.userToFollow
└── Integrates with: Sidebar system
```

## Action Flow

```
User clicks collaborator
    ↓
CollaboratorItem onClick handler
    ↓
actionManager.executeAction("goToCollaborator", collaborator)
    ↓
actionGoToCollaborator.perform()
    ↓
setAppState({ userToFollow: { socketId, username } })
    ↓
FollowMode component displays
    ↓
Canvas follows collaborator's viewport
```

## Cursor Following Flow

```
Collaborator moves cursor
    ↓
WebSocket message (Collab.tsx)
    ↓
appState.collaborators[socketId].pointer = { x, y, tool }
    ↓
renderRemoteCursors() in clients.ts
    ↓
Canvas renders cursor + username label
    ↓
If userToFollow === socketId:
    └── Canvas viewport follows cursor
```

## File Organization

```
packages/excalidraw/
├── components/
│   ├── CollaboratorPanel/ (NEW)
│   │   ├── CollaboratorPanel.tsx (NEW)
│   │   ├── CollaboratorPanel.scss (NEW)
│   │   ├── CollaboratorList.tsx (NEW)
│   │   ├── CollaboratorItem.tsx (NEW)
│   │   └── CollaboratorItem.scss (NEW)
│   ├── Avatar.tsx (existing - reuse)
│   ├── UserList.tsx (existing - reference)
│   └── Sidebar/ (existing - integrate with)
├── types.ts (existing - Collaborator type)
├── clients.ts (existing - utilities)
└── css/
    └── variables.module.scss (existing - use variables)
```

## Performance Considerations

```
Rendering
├── Memoize CollaboratorItem to prevent re-renders
├── Use shallow equality for collaborator data
├── Virtualize list if 100+ collaborators
└── Debounce search input

Updates
├── Only re-render when collaborators Map changes
├── Use Map.forEach for iteration (efficient)
└── Deduplicate by user id (see UserList pattern)

Memory
├── No memory leaks on unmount
├── Clean up event listeners
└── Unsubscribe from state updates
```

