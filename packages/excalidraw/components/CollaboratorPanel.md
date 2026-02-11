# CollaboratorPanel Component

A React component that displays a list of collaborators in the current drawing session.

## Features

- ✅ Display collaborator name, avatar, and online status
- ✅ Click to follow a collaborator's cursor
- ✅ Share button to copy session URL
- ✅ Kick button for removing collaborators (admin only)
- ✅ Visual indicator for currently followed user
- ✅ Online status indicators (active/idle/away)
- ✅ Responsive hover states

## Usage

```tsx
import { CollaboratorPanel } from "./components/CollaboratorPanel";

<CollaboratorPanel
  collaborators={collaboratorsMap}
  userToFollow={currentUserToFollow}
  currentUserSocketId={mySocketId}
  onFollowCollaborator={(socketId) => {
    // Handle following a collaborator
    actionManager.executeAction(actionGoToCollaborator, collaborators.get(socketId));
  }}
  onKickCollaborator={(socketId) => {
    // Handle kicking a collaborator (admin only)
    socket.emit("kick-user", socketId);
  }}
  onShareSession={() => {
    // Handle sharing session URL
    navigator.clipboard.writeText(window.location.href);
  }}
  isAdmin={true}
/>
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `collaborators` | `Map<SocketId, Collaborator>` | Yes | Map of all collaborators |
| `userToFollow` | `SocketId \| null` | Yes | Currently followed user's socket ID |
| `currentUserSocketId` | `SocketId` | No | Current user's socket ID (to exclude from list) |
| `onFollowCollaborator` | `(socketId: SocketId) => void` | Yes | Callback when clicking to follow |
| `onKickCollaborator` | `(socketId: SocketId) => void` | No | Callback when kicking a user |
| `onShareSession` | `() => void` | No | Callback when clicking Share button |
| `isAdmin` | `boolean` | No | Whether current user is admin (shows kick buttons) |
| `className` | `string` | No | Additional CSS class |

## Styling

The component uses SCSS with CSS variables for theming. Key classes:

- `.CollaboratorPanel` - Main container
- `.CollaboratorPanel__item` - Individual collaborator row
- `.CollaboratorPanel__status-indicator` - Online status dot
- `.CollaboratorPanel__kick-button` - Remove button (admin only)

## Online Status

Status is derived from `collaborator.userState`:
- `ACTIVE` → Green dot
- `IDLE` → Yellow dot  
- `AWAY` → Gray dot

