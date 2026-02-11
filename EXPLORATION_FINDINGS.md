# Collaborator Panel Implementation - Exploration Findings

## 1. Collaborator Types & Data Structures

### Main Collaborator Type
**Location:** `packages/excalidraw/types.ts` (lines 70-90)

```typescript
export type Collaborator = Readonly<{
  pointer?: CollaboratorPointer;
  button?: "up" | "down";
  selectedElementIds?: AppState["selectedElementIds"];
  username?: string | null;
  userState?: UserIdleState;
  color?: { background: string; stroke: string };
  avatarUrl?: string;  // defaults to username initials if not present
  id?: string;         // user id for filtering duplicates
  socketId?: SocketId;
  isCurrentUser?: boolean;
  isInCall?: boolean;
  isSpeaking?: boolean;
  isMuted?: boolean;
}>;
```

### CollaboratorPointer Type
```typescript
export type CollaboratorPointer = {
  x: number;
  y: number;
  tool: "pointer" | "laser";
  renderCursor?: boolean;  // default: true
  laserColor?: string;     // defaults to collaborator's cursor color
};
```

### Storage
- **AppState:** `collaborators: Map<SocketId, Collaborator>`
- **SceneData:** `collaborators?: Map<SocketId, Collaborator>`

## 2. Collaborator Management

### Key Files
- **Collaboration Logic:** `excalidraw-app/collab/Collab.tsx` (1050 lines)
- **Cursor Rendering:** `packages/excalidraw/clients.ts` - `renderRemoteCursors()`
- **Color Assignment:** `getClientColor()` - generates HSL colors based on user id/socketId hash

### Current UI Components
- **UserList:** `packages/excalidraw/components/UserList.tsx` - displays collaborators with filtering
- **Avatar:** `packages/excalidraw/components/Avatar.tsx` - reusable avatar component
- **LiveCollaborationTrigger:** `packages/excalidraw/components/live-collaboration/LiveCollaborationTrigger.tsx`
- **FollowMode:** `packages/excalidraw/components/FollowMode/FollowMode.tsx` - shows "Following [username]" badge

### Actions
- **goToCollaborator:** `packages/excalidraw/actions/actionNavigate.tsx` - navigates to/follows a collaborator
  - Sets `appState.userToFollow` with socketId and username
  - Toggles follow mode on/off

## 3. UI Component Patterns

### Component Structure
- **Island:** Wrapper component with shadow/border-radius styling
- **Button:** Generic button with `onSelect` callback, supports `selected` state
- **Sidebar:** Dockable sidebar with tabs (right-side panel system)
  - Uses `SidebarTabs`, `SidebarTab`, `SidebarTabTrigger` components
  - Supports docked/floating modes
  - Integrates with `appState.openSidebar`

### Styling Patterns
- **SCSS Modules:** Uses `@use` imports from `css/variables.module.scss`
- **CSS Variables:** Theme-aware variables (light/dark mode)
- **Mixins:** `avatarStyles`, `outlineButtonStyles`, etc.
- **BEM Naming:** `.UserList__wrapper`, `.UserList__collaborator`, etc.

## 4. Cursor Following Implementation

### Current Implementation
- **Cursor Rendering:** `renderRemoteCursors()` in `clients.ts` paints remote pointers on canvas
- **Cursor Position:** Stored in `CollaboratorPointer` (x, y coordinates)
- **Cursor Display:** Shows username label and colored cursor
- **Laser Tool:** Special cursor mode with custom SVG (see `cursor.ts`)

### Follow Mode
- **Component:** `FollowMode.tsx` - displays badge with username and disconnect button
- **State:** `appState.userToFollow: UserToFollow | null`
- **Styling:** Positioned absolutely, z-index 9999, with badge styling

## 5. Share Functionality

### Share Dialog
**Location:** `excalidraw-app/share/ShareDialog.tsx`

Features:
- Copy room link to clipboard
- Native share API support (iOS/Windows/Android)
- QR code generation
- Active room link display

### Live Collaboration Trigger
- Button in toolbar showing collaborator count
- Toggles share/collaboration dialog
- Active state styling (green color)

## 6. Component Styling Patterns

### Avatar Styling
**Mixin:** `avatarStyles` in `variables.module.scss`
- Size: `var(--avatar-size, 1.5rem)`
- Circular with border-radius 100%
- Flex centered content
- Active state: `scale(0.94)`
- Image support with fallback to initials

### UserList Styling
- CSS Grid with responsive avatar sizing
- Popover for overflow collaborators (8+ threshold)
- Status icons (microphone, speaking indicator)
- Dark mode support with CSS variables

### Island Component
- Wrapper with shadow and border-radius
- Padding via CSS variable
- Zen mode support (removes shadow)

## Key Takeaways for Implementation

1. **Collaborator data** is already well-structured with all needed properties
2. **Sidebar system** is the right place for a collaborator panel
3. **Avatar component** is reusable and follows established patterns
4. **Styling** uses SCSS modules with CSS variables for theming
5. **Actions system** handles collaborator interactions (goToCollaborator)
6. **Follow mode** already exists for tracking a specific user
7. **Status indicators** (muted, speaking, in-call) are already implemented

