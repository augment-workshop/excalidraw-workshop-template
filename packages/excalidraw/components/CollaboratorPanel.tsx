import React from "react";
import clsx from "clsx";

import { copyTextToSystemClipboard } from "../clipboard";
import { getClientColor, getNameInitial } from "../clients";
import { Avatar } from "./Avatar";
import { FilledButton } from "./FilledButton";
import { share, CloseIcon } from "./icons";
import { Island } from "./Island";
import { ScrollableList } from "./ScrollableList";

import type { Collaborator, SocketId } from "../types";

import "./CollaboratorPanel.scss";

export interface CollaboratorPanelProps {
  collaborators: Map<SocketId, Collaborator>;
  userToFollow: SocketId | null;
  sessionUrl?: string;
  isAdmin?: boolean;
  onFollowCollaborator?: (socketId: SocketId) => void;
  onKickCollaborator?: (socketId: SocketId) => void;
  onShareClick?: () => void;
}

export const CollaboratorPanel: React.FC<CollaboratorPanelProps> = ({
  collaborators,
  userToFollow,
  sessionUrl,
  isAdmin = false,
  onFollowCollaborator,
  onKickCollaborator,
  onShareClick,
}) => {
  const collaboratorsArray = Array.from(collaborators.entries()).map(
    ([socketId, collaborator]) => ({
      socketId,
      ...collaborator,
    }),
  );

  const handleCopySessionUrl = async () => {
    if (sessionUrl) {
      try {
        await copyTextToSystemClipboard(sessionUrl);
      } catch (error) {
        console.error("Failed to copy session URL:", error);
      }
    }
    onShareClick?.();
  };

  const handleFollowClick = (socketId: SocketId) => {
    onFollowCollaborator?.(socketId);
  };

  const handleKickClick = (socketId: SocketId) => {
    if (window.confirm("Are you sure you want to remove this collaborator?")) {
      onKickCollaborator?.(socketId);
    }
  };

  const isOnline = (collaborator: Collaborator) => {
    return collaborator.userState !== "away" && collaborator.userState !== "idle";
  };

  return (
    <div className="CollaboratorPanel">
      <Island padding={2}>
        <div className="CollaboratorPanel__header">
          <h3 className="CollaboratorPanel__title">
            Collaborators ({collaboratorsArray.length})
          </h3>
          {sessionUrl && (
            <FilledButton
              size="medium"
              label="Share"
              icon={share}
              onClick={handleCopySessionUrl}
            />
          )}
        </div>

        <ScrollableList
          className="CollaboratorPanel__list"
          placeholder="No collaborators yet"
        >
          {collaboratorsArray.map((collaborator) => {
            const background = getClientColor(
              collaborator.socketId!,
              collaborator,
            );
            const isBeingFollowed = collaborator.socketId === userToFollow;
            const online = isOnline(collaborator);

            return (
              <div
                key={collaborator.socketId}
                className={clsx("CollaboratorPanel__item", {
                  "CollaboratorPanel__item--followed": isBeingFollowed,
                  "CollaboratorPanel__item--current": collaborator.isCurrentUser,
                  "CollaboratorPanel__item--offline": !online,
                })}
              >
                <div
                  className="CollaboratorPanel__item-info"
                  onClick={() =>
                    !collaborator.isCurrentUser &&
                    handleFollowClick(collaborator.socketId!)
                  }
                  style={{ cursor: collaborator.isCurrentUser ? "default" : "pointer" }}
                >
                  <div className="CollaboratorPanel__avatar-wrapper">
                    <Avatar
                      color={background}
                      onClick={() => {}}
                      name={collaborator.username || "Unknown"}
                      src={collaborator.avatarUrl}
                      className={clsx({
                        "CollaboratorPanel__avatar--offline": !online,
                      })}
                    />
                    <div
                      className={clsx("CollaboratorPanel__status-indicator", {
                        "CollaboratorPanel__status-indicator--online": online,
                        "CollaboratorPanel__status-indicator--offline": !online,
                      })}
                    />
                  </div>
                  <div className="CollaboratorPanel__user-details">
                    <div className="CollaboratorPanel__username">
                      {collaborator.username || "Unknown"}
                      {collaborator.isCurrentUser && " (You)"}
                    </div>
                    {isBeingFollowed && (
                      <div className="CollaboratorPanel__following-badge">
                        Following
                      </div>
                    )}
                  </div>
                </div>

                {isAdmin && !collaborator.isCurrentUser && (
                  <button
                    className="CollaboratorPanel__kick-button"
                    onClick={() => handleKickClick(collaborator.socketId!)}
                    title="Remove collaborator"
                    aria-label="Remove collaborator"
                  >
                    {CloseIcon}
                  </button>
                )}
              </div>
            );
          })}
        </ScrollableList>
      </Island>
    </div>
  );
};

