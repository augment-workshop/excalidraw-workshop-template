# Technical Reference - Collaborator Panel Implementation

## File Locations & Key Code

### 1. Type Definitions
- **Main Types:** `packages/excalidraw/types.ts` (lines 70-110)
  - `Collaborator`, `CollaboratorPointer`, `SocketId`
  - `AppState.collaborators: Map<SocketId, Collaborator>`

### 2. Existing Components to Reference

#### Avatar Component
- **File:** `packages/excalidraw/components/Avatar.tsx`
- **Props:** `color`, `onClick`, `name`, `src` (avatarUrl), `className`
- **Pattern:** Displays initials or image, styled with CSS variables

#### UserList Component
- **File:** `packages/excalidraw/components/UserList.tsx`
- **Features:** Filters duplicates by user id, responsive avatar display, popover for overflow
- **Key Logic:** Deduplicates collaborators, handles search filtering

#### Sidebar System
- **Main:** `packages/excalidraw/components/Sidebar/Sidebar.tsx`
- **Sub-components:** `SidebarTabs`, `SidebarTab`, `SidebarTabTrigger`, `SidebarHeader`
- **Integration:** Uses `appState.openSidebar` to control visibility
- **Docking:** Supports docked/floating modes with `onDock` callback

### 3. Styling References

#### Avatar Mixin
**File:** `packages/excalidraw/css/variables.module.scss` (lines 174-198)
```scss
@mixin avatarStyles {
  width: var(--avatar-size, 1.5rem);
  height: var(--avatar-size, 1.5rem);
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  // ... more styles
}
```

#### CSS Variables Used
- `--avatar-size`: Avatar dimensions
- `--color-primary`, `--color-primary-hover`: Theme colors
- `--island-bg-color`, `--shadow-island`: Island styling
- `--sidebar-bg-color`, `--sidebar-border-color`: Sidebar styling

### 4. Action System

#### goToCollaborator Action
- **File:** `packages/excalidraw/actions/actionNavigate.tsx`
- **Behavior:** Toggles follow mode for a collaborator
- **Sets:** `appState.userToFollow: { socketId, username }`
- **PanelComponent:** Renders avatar with status indicators

### 5. Cursor & Follow Mode

#### Cursor Rendering
- **Function:** `renderRemoteCursors()` in `packages/excalidraw/clients.ts`
- **Input:** `appState.collaborators` Map
- **Output:** Paints cursors on canvas with username labels

#### Follow Mode Component
- **File:** `packages/excalidraw/components/FollowMode/FollowMode.tsx`
- **Props:** `width`, `height`, `userToFollow`, `onDisconnect`
- **Display:** Badge showing "Following [username]" with close button

### 6. Collaboration Data Flow

#### Collaborator Updates
- **Source:** WebSocket messages from `excalidraw-app/collab/Collab.tsx`
- **Storage:** `appState.collaborators` Map (keyed by SocketId)
- **Updates:** Pointer position, selection, idle state, call status

#### Share Functionality
- **Dialog:** `excalidraw-app/share/ShareDialog.tsx`
- **Link:** Generated from `generateCollaborationLinkData()`
- **QR Code:** `excalidraw-app/share/QRCode.tsx`

## Implementation Patterns to Follow

1. **Component Props:** Use TypeScript interfaces, destructure in function params
2. **Styling:** Use SCSS modules with `@use` imports, CSS variables for theming
3. **State Management:** Use Jotai atoms for global state (see `app-jotai.ts`)
4. **Accessibility:** Include `title` attributes, semantic HTML, keyboard support
5. **Responsive:** Use CSS Grid/Flex, handle mobile with media queries
6. **Theming:** Support light/dark modes via CSS variables

## Key Utilities

- **getClientColor():** Generates consistent color for collaborator
- **getNameInitial():** Gets first character of name (handles surrogate pairs)
- **useUIAppState():** Hook to access app state
- **useExcalidrawSetAppState():** Hook to update app state
- **useExcalidrawActionManager():** Hook to render actions

