import clsx from "clsx";
import React from "react";

import { copyTextToSystemClipboard } from "../clipboard";
import { getClientColor } from "../clients";
import { useCopyStatus } from "../hooks/useCopiedIndicator";

import { Avatar } from "./Avatar";
import { FilledButton } from "./FilledButton";
import { Island } from "./Island";
import { ScrollableList } from "./ScrollableList";
import Stack from "./Stack";
import { share, usersIcon } from "./icons";
import { useExcalidrawAppState, useExcalidrawSetAppState } from "./App";

import "./CollaboratorPanel.scss";

import type { Collaborator, SocketId } from "../types";

interface CollaboratorPanelProps {
  className?: string;
  sessionUrl?: string;
  onKickCollaborator?: (socketId: SocketId) => void;
  isAdmin?: boolean;
}

export const CollaboratorPanel: React.FC<CollaboratorPanelProps> = ({
  className,
  sessionUrl,
  onKickCollaborator,
  isAdmin = false,
}) => {
  const appState = useExcalidrawAppState();
  const setAppState = useExcalidrawSetAppState();
  const { onCopy, copyStatus } = useCopyStatus();

  const collaborators = appState.collaborators;
  const userToFollow = appState.userToFollow;

  // Convert collaborators map to array
  const collaboratorsArray = Array.from(collaborators.entries()).map(
    ([socketId, collaborator]) => ({
      socketId,
      ...collaborator,
    }),
  );

  const handleFollowCollaborator = (collaborator: Collaborator) => {
    if (!collaborator.socketId) {
      return;
    }

    // Toggle follow state
    if (userToFollow?.socketId === collaborator.socketId) {
      setAppState({ userToFollow: null });
    } else {
      setAppState({
        userToFollow: {
          socketId: collaborator.socketId,
          username: collaborator.username || "",
        },
      });
    }
  };

  const handleShareClick = async () => {
    if (!sessionUrl) {
      return;
    }

    try {
      await copyTextToSystemClipboard(sessionUrl);
      onCopy();
    } catch (error) {
      console.error("Failed to copy session URL:", error);
    }
  };

  const handleKickCollaborator = (socketId: SocketId) => {
    if (onKickCollaborator && isAdmin) {
      onKickCollaborator(socketId);
    }
  };

  const renderCollaboratorItem = (
    collaborator: Collaborator & { socketId: SocketId },
  ) => {
    const isBeingFollowed = userToFollow?.socketId === collaborator.socketId;
    const isOnline = collaborator.userState !== "idle";
    const background = getClientColor(collaborator.socketId, collaborator);

    return (
      <div
        key={collaborator.socketId}
        className={clsx("CollaboratorPanel__item", {
          "CollaboratorPanel__item--followed": isBeingFollowed,
          "CollaboratorPanel__item--current": collaborator.isCurrentUser,
        })}
      >
        <div
          className="CollaboratorPanel__item-info"
          onClick={() => handleFollowCollaborator(collaborator)}
        >
          <Avatar
            color={background}
            onClick={() => {}}
            name={collaborator.username || ""}
            src={collaborator.avatarUrl}
            className={clsx({
              "is-followed": isBeingFollowed,
              "is-current-user": collaborator.isCurrentUser,
            })}
          />
          <div className="CollaboratorPanel__item-details">
            <div className="CollaboratorPanel__item-name">
              {collaborator.username || "Anonymous"}
              {collaborator.isCurrentUser && " (You)"}
            </div>
            <div
              className={clsx("CollaboratorPanel__item-status", {
                "CollaboratorPanel__item-status--online": isOnline,
                "CollaboratorPanel__item-status--offline": !isOnline,
              })}
            >
              {isOnline ? "Online" : "Idle"}
            </div>
          </div>
        </div>
        {isAdmin && !collaborator.isCurrentUser && (
          <button
            className="CollaboratorPanel__item-kick"
            onClick={() => handleKickCollaborator(collaborator.socketId)}
            title="Remove collaborator"
          >
            ×
          </button>
        )}
      </div>
    );
  };

  return (
    <Island className={clsx("CollaboratorPanel", className)} padding={2}>
      <Stack.Col gap={2}>
        <div className="CollaboratorPanel__header">
          <h3 className="CollaboratorPanel__title">
            {usersIcon} Collaborators ({collaboratorsArray.length})
          </h3>
        </div>

        {sessionUrl && (
          <FilledButton
            size="large"
            label="Share Session"
            icon={share}
            status={copyStatus}
            onClick={handleShareClick}
            fullWidth
          />
        )}

        <ScrollableList
          className="CollaboratorPanel__list"
          placeholder="No collaborators"
        >
          {collaboratorsArray.map(renderCollaboratorItem)}
        </ScrollableList>
      </Stack.Col>
    </Island>
  );
};
