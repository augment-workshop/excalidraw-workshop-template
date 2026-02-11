import React, { useState } from "react";
import clsx from "clsx";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { Island } from "./Island";
import { copyTextToSystemClipboard } from "../clipboard";
import { getClientColor } from "../clients";
import type { Collaborator, SocketId } from "../types";

import "./CollaboratorPanel.scss";

interface CollaboratorPanelProps {
  collaborators: Map<SocketId, Collaborator>;
  userToFollow: { socketId: SocketId; username: string } | null;
  sessionUrl?: string;
  isAdmin?: boolean;
  onFollowCollaborator: (socketId: SocketId, username: string) => void;
  onUnfollow: () => void;
  onKickCollaborator?: (socketId: SocketId) => void;
}

export const CollaboratorPanel: React.FC<CollaboratorPanelProps> = ({
  collaborators,
  userToFollow,
  sessionUrl,
  isAdmin = false,
  onFollowCollaborator,
  onUnfollow,
  onKickCollaborator,
}) => {
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const handleShareClick = async () => {
    if (!sessionUrl) {
      return;
    }

    try {
      await copyTextToSystemClipboard(sessionUrl);
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  const handleCollaboratorClick = (socketId: SocketId, collaborator: Collaborator) => {
    if (collaborator.isCurrentUser) {
      return;
    }

    if (userToFollow?.socketId === socketId) {
      onUnfollow();
    } else {
      onFollowCollaborator(socketId, collaborator.username || "Unknown");
    }
  };

  const handleKickClick = (socketId: SocketId, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onKickCollaborator) {
      onKickCollaborator(socketId);
    }
  };

  const collaboratorArray = Array.from(collaborators.entries());

  return (
    <Island className="CollaboratorPanel" padding={2}>
      <div className="CollaboratorPanel__header">
        <h3 className="CollaboratorPanel__title">
          Collaborators ({collaboratorArray.length})
        </h3>
        {sessionUrl && (
          <Button
            onSelect={handleShareClick}
            className="CollaboratorPanel__share-button"
          >
            {copiedToClipboard ? "Copied!" : "Share"}
          </Button>
        )}
      </div>

      <div className="CollaboratorPanel__list">
        {collaboratorArray.map(([socketId, collaborator]) => {
          const isFollowing = userToFollow?.socketId === socketId;
          const isOnline = collaborator.userState === "active";
          const background = getClientColor(socketId, collaborator);

          return (
            <div
              key={socketId}
              className={clsx("CollaboratorPanel__item", {
                "CollaboratorPanel__item--following": isFollowing,
                "CollaboratorPanel__item--current": collaborator.isCurrentUser,
              })}
              onClick={() => handleCollaboratorClick(socketId, collaborator)}
            >
              <div className="CollaboratorPanel__item-info">
                <Avatar
                  color={background}
                  onClick={() => {}}
                  name={collaborator.username || "Unknown"}
                  src={collaborator.avatarUrl}
                  className={clsx({
                    "is-followed": isFollowing,
                    "is-current-user": collaborator.isCurrentUser,
                  })}
                />
                <div className="CollaboratorPanel__item-details">
                  <div className="CollaboratorPanel__item-name">
                    {collaborator.username || "Unknown"}
                    {collaborator.isCurrentUser && " (You)"}
                  </div>
                  <div
                    className={clsx("CollaboratorPanel__item-status", {
                      "CollaboratorPanel__item-status--online": isOnline,
                      "CollaboratorPanel__item-status--offline": !isOnline,
                    })}
                  >
                    {isOnline ? "Online" : "Offline"}
                  </div>
                </div>
              </div>

              {isAdmin && !collaborator.isCurrentUser && onKickCollaborator && (
                <button
                  className="CollaboratorPanel__kick-button"
                  onClick={(e) => handleKickClick(socketId, e)}
                  title="Remove collaborator"
                >
                  ✕
                </button>
              )}
            </div>
          );
        })}

        {collaboratorArray.length === 0 && (
          <div className="CollaboratorPanel__empty">
            No collaborators yet. Share the session URL to invite others!
          </div>
        )}
      </div>
    </Island>
  );
};

