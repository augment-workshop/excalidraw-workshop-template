# Code Patterns & Examples

## 1. Component Pattern - Avatar

```typescript
// From Avatar.tsx
type AvatarProps = {
  onClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  color: string;
  name: string;
  src?: string;
  className?: string;
};

export const Avatar = ({ color, onClick, name, src, className }: AvatarProps) => {
  const shortName = getNameInitial(name);
  const [error, setError] = useState(false);
  const loadImg = !error && src;
  const style = loadImg ? undefined : { background: color };
  return (
    <div className={clsx("Avatar", className)} style={style} onClick={onClick}>
      {loadImg ? (
        <img className="Avatar-img" src={src} alt={shortName} />
      ) : (
        shortName
      )}
    </div>
  );
};
```

## 2. Styling Pattern - SCSS with Variables

```scss
// From UserList.scss
@use "../css/variables.module" as *;

.excalidraw {
  --avatar-size: 1.75rem;
  --avatarList-gap: 0.625rem;

  &.theme--dark {
    --userlist-hint-bg-color: var(--color-gray-90);
  }

  .UserList {
    display: flex;
    gap: var(--avatarList-gap);
    max-width: var(--max-size);
  }

  .UserList > * {
    pointer-events: var(--ui-pointerEvents);
  }
}
```

## 3. Hook Pattern - useUIAppState

```typescript
// Usage pattern from components
import { useUIAppState } from "../../context/ui-appState";
import { useExcalidrawSetAppState } from "../App";

const MyComponent = () => {
  const appState = useUIAppState();
  const setAppState = useExcalidrawSetAppState();

  const handleClick = () => {
    setAppState({ openSidebar: "collaborators" });
  };

  return <div>{appState.collaborators.size} collaborators</div>;
};
```

## 4. Action Pattern - goToCollaborator

```typescript
// From actionNavigate.tsx
export const actionGoToCollaborator = register<Collaborator>({
  name: "goToCollaborator",
  label: "Go to a collaborator",
  viewMode: true,
  perform: (_elements, appState, collaborator) => {
    return {
      appState: {
        ...appState,
        userToFollow: collaborator.socketId ? {
          socketId: collaborator.socketId,
          username: collaborator.username || "",
        } : null,
      },
    };
  },
  PanelComponent: ({ data, appState }) => {
    const { socketId, collaborator } = data as GoToCollaboratorComponentProps;
    const background = getClientColor(socketId, collaborator);
    return <Avatar color={background} name={collaborator.username || ""} />;
  },
});
```

## 5. Sidebar Integration Pattern

```typescript
// Sidebar structure
<Sidebar name="collaborators" docked={docked} onDock={handleDock}>
  <Sidebar.Header>Collaborators</Sidebar.Header>
  <Sidebar.Tabs>
    <Sidebar.Tab name="list">
      <UserList collaborators={appState.collaborators} />
    </Sidebar.Tab>
  </Sidebar.Tabs>
</Sidebar>
```

## 6. Collaborator Data Access Pattern

```typescript
// Iterating collaborators
appState.collaborators.forEach((collaborator, socketId) => {
  const userId = collaborator.id || socketId;
  const color = getClientColor(socketId, collaborator);
  const initial = getNameInitial(collaborator.username);
  // Use data...
});

// Getting specific collaborator
const collaborator = appState.collaborators.get(socketId);
if (collaborator?.isInCall) {
  // Handle in-call status
}
```

## 7. Status Indicator Pattern

```typescript
// From actionNavigate.tsx
const statusClassNames = clsx({
  "is-followed": isBeingFollowed,
  "is-current-user": collaborator.isCurrentUser === true,
  "is-speaking": collaborator.isSpeaking,
  "is-in-call": collaborator.isInCall,
  "is-muted": collaborator.isMuted,
});

// Conditional rendering
{collaborator.isInCall && (
  collaborator.isSpeaking ? (
    <SpeakingIndicator />
  ) : collaborator.isMuted ? (
    <MutedIcon />
  ) : (
    <MicrophoneIcon />
  )
)}
```

## 8. Responsive Component Pattern

```typescript
// From LiveCollaborationTrigger.tsx
const showIconOnly = 
  editorInterface?.formFactor !== "desktop" ||
  appState.width < MQ_MIN_WIDTH_DESKTOP;

return (
  <Button>
    {showIconOnly ? <ShareIcon /> : "Share"}
    {appState.collaborators.size > 0 && (
      <div className="CollabButton-collaborators">
        {appState.collaborators.size}
      </div>
    )}
  </Button>
);
```

