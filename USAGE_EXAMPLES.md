# Usage Examples - Collaborator Panel Implementation

## 1. Using Avatar Component

```typescript
import { Avatar } from "../Avatar";
import { getClientColor, getNameInitial } from "../../clients";

const MyCollaboratorItem = ({ collaborator, socketId }) => {
  const color = getClientColor(socketId, collaborator);
  
  return (
    <Avatar
      color={color}
      name={collaborator.username || "Unknown"}
      src={collaborator.avatarUrl}
      onClick={() => handleFollowCollaborator(collaborator)}
      className="CollaboratorPanel__avatar"
    />
  );
};
```

## 2. Accessing Collaborators from AppState

```typescript
import { useUIAppState } from "../../context/ui-appState";

const CollaboratorPanel = () => {
  const appState = useUIAppState();
  
  // Iterate all collaborators
  const collaboratorsList = Array.from(appState.collaborators.entries()).map(
    ([socketId, collaborator]) => ({
      socketId,
      collaborator,
      color: getClientColor(socketId, collaborator),
    })
  );
  
  // Filter by criteria
  const activeCollaborators = collaboratorsList.filter(
    ({ collaborator }) => collaborator.username?.trim()
  );
  
  return <div>{activeCollaborators.length} collaborators</div>;
};
```

## 3. Triggering Follow Action

```typescript
import { useExcalidrawActionManager } from "../App";
import type { GoToCollaboratorComponentProps } from "../UserList";

const FollowButton = ({ collaborator, socketId }) => {
  const actionManager = useExcalidrawActionManager();
  
  const handleFollow = () => {
    const data: GoToCollaboratorComponentProps = {
      socketId,
      collaborator,
      withName: true,
      isBeingFollowed: false,
    };
    actionManager.executeAction("goToCollaborator", data);
  };
  
  return <button onClick={handleFollow}>Follow</button>;
};
```

## 4. Updating AppState

```typescript
import { useExcalidrawSetAppState } from "../App";

const CollaboratorPanel = () => {
  const setAppState = useExcalidrawSetAppState();
  
  const handleOpenPanel = () => {
    setAppState({ openSidebar: "collaborators" });
  };
  
  const handleClosePanel = () => {
    setAppState({ openSidebar: null });
  };
  
  return (
    <button onClick={handleOpenPanel}>Open Collaborators</button>
  );
};
```

## 5. Status Indicator Rendering

```typescript
import { microphoneIcon, microphoneMutedIcon } from "../icons";

const StatusIndicators = ({ collaborator }) => {
  if (!collaborator.isInCall) {
    return null;
  }
  
  return (
    <div className="CollaboratorPanel__status-icons">
      {collaborator.isSpeaking ? (
        <div className="speaking-indicator" title="Speaking">
          <div /><div /><div />
        </div>
      ) : collaborator.isMuted ? (
        <div className="muted-icon" title="Muted">
          {microphoneMutedIcon}
        </div>
      ) : (
        <div className="in-call-icon" title="In call">
          {microphoneIcon}
        </div>
      )}
    </div>
  );
};
```

## 6. Deduplicating Collaborators

```typescript
// Pattern from UserList.tsx
const uniqueCollaboratorsMap = new Map<string, Collaborator>();

appState.collaborators.forEach((collaborator, socketId) => {
  // Use user id if available, otherwise socketId
  const clientId = collaborator.id || socketId;
  
  // This overwrites duplicates with same user id
  uniqueCollaboratorsMap.set(clientId, {
    ...collaborator,
    socketId,
  });
});

const uniqueCollaborators = Array.from(uniqueCollaboratorsMap.values());
```

## 7. Styling with CSS Variables

```scss
// CollaboratorPanel.scss
@use "../../css/variables.module" as *;

.excalidraw {
  --collaborator-item-height: 3rem;
  --collaborator-item-gap: 0.5rem;
  
  &.theme--dark {
    --collaborator-item-bg: var(--color-gray-90);
    --collaborator-item-hover-bg: var(--color-gray-80);
  }
  
  .CollaboratorPanel {
    display: flex;
    flex-direction: column;
    gap: var(--collaborator-item-gap);
  }
  
  .CollaboratorPanel__item {
    display: flex;
    align-items: center;
    height: var(--collaborator-item-height);
    padding: 0.5rem;
    border-radius: var(--border-radius-md);
    cursor: pointer;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: var(--collaborator-item-hover-bg);
    }
    
    &.is-current-user {
      opacity: 0.6;
    }
    
    &.is-being-followed {
      border: 2px solid var(--color-primary);
    }
  }
  
  .CollaboratorPanel__avatar {
    flex-shrink: 0;
    margin-right: 0.75rem;
  }
  
  .CollaboratorPanel__username {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
```

## 8. Memoized Component Pattern

```typescript
import React from "react";
import { isShallowEqual } from "@excalidraw/common";

const CollaboratorItem = React.memo(
  ({ collaborator, socketId, isBeingFollowed, onFollow }) => {
    return (
      <div className="CollaboratorPanel__item">
        <Avatar color={getClientColor(socketId, collaborator)} />
        <span>{collaborator.username}</span>
        <button onClick={onFollow}>Follow</button>
      </div>
    );
  },
  (prev, next) => {
    // Custom comparison for memoization
    return (
      prev.socketId === next.socketId &&
      prev.isBeingFollowed === next.isBeingFollowed &&
      isShallowEqual(prev.collaborator, next.collaborator, [
        "username",
        "avatarUrl",
        "isInCall",
        "isSpeaking",
        "isMuted",
      ])
    );
  }
);
```

## 9. Empty State Handling

```typescript
const CollaboratorList = ({ collaborators }) => {
  if (collaborators.length === 0) {
    return (
      <div className="CollaboratorPanel__empty">
        <p>No collaborators yet</p>
        <p className="hint">Share your drawing to collaborate</p>
      </div>
    );
  }
  
  return (
    <div className="CollaboratorPanel__list">
      {collaborators.map(({ socketId, collaborator }) => (
        <CollaboratorItem
          key={socketId}
          socketId={socketId}
          collaborator={collaborator}
        />
      ))}
    </div>
  );
};
```

## 10. Sidebar Integration

```typescript
import { Sidebar } from "../Sidebar";

const App = () => {
  return (
    <Sidebar name="collaborators">
      <Sidebar.Header>Collaborators</Sidebar.Header>
      <Sidebar.Tabs>
        <Sidebar.Tab name="list">
          <CollaboratorPanel />
        </Sidebar.Tab>
      </Sidebar.Tabs>
    </Sidebar>
  );
};
```

