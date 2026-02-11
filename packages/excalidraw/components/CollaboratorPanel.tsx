/**
 * CollaboratorPanel - A panel component for displaying and managing collaborators
 *
 * @example
 * ```tsx
 * import { CollaboratorPanel } from "./components/CollaboratorPanel";
 *
 * <CollaboratorPanel
 *   collaborators={appState.collaborators}
 *   userToFollow={appState.userToFollow?.socketId || null}
 *   onShare={() => {
 *     // Custom share logic
 *     navigator.clipboard.writeText(window.location.href);
 *   }}
 *   onKick={(socketId) => {
 *     // Handle removing a collaborator
 *     console.log("Kick user:", socketId);
 *   }}
 *   isAdmin={true}
 * />
 * ```
 */

import clsx from "clsx";
import React from "react";

import { getClientColor } from "../clients";
import { useExcalidrawActionManager, useExcalidrawSetAppState } from "./App";

import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { Island } from "./Island";
import { Tooltip } from "./Tooltip";
import { share, TrashIcon, eyeIcon } from "./icons";

import type { Collaborator, SocketId } from "../types";

import "./CollaboratorPanel.scss";

interface CollaboratorPanelProps {
  collaborators: Map<SocketId, Collaborator>;
  userToFollow: SocketId | null;
  onShare?: () => void;
  onKick?: (socketId: SocketId) => void;
  isAdmin?: boolean;
}

export const CollaboratorPanel: React.FC<CollaboratorPanelProps> = ({
  collaborators,
  userToFollow,
  onShare,
  onKick,
  isAdmin = false,
}) => {
  const actionManager = useExcalidrawActionManager();
  const setAppState = useExcalidrawSetAppState();

  const collaboratorArray = Array.from(collaborators.entries()).filter(
    ([_, collaborator]) => collaborator.username?.trim() && !collaborator.isCurrentUser,
  );

  const handleFollowCollaborator = (socketId: SocketId, collaborator: Collaborator) => {
    if (userToFollow === socketId) {
      // Unfollow
      setAppState({ userToFollow: null });
    } else {
      // Follow
      setAppState({
        userToFollow: {
          socketId,
          username: collaborator.username || "",
        },
      });
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare();
    } else {
      // Default behavior: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="CollaboratorPanel">
      <Island padding={2}>
        <div className="CollaboratorPanel__header">
          <h3 className="CollaboratorPanel__title">
            Collaborators ({collaboratorArray.length})
          </h3>
          <Button
            onSelect={handleShare}
            className="CollaboratorPanel__share-button"
            title="Share"
          >
            {share}
          </Button>
        </div>

        <div className="CollaboratorPanel__list">
          {collaboratorArray.length === 0 ? (
            <div className="CollaboratorPanel__empty">
              No collaborators yet
            </div>
          ) : (
            collaboratorArray.map(([socketId, collaborator]) => {
              const isFollowing = userToFollow === socketId;
              const background = getClientColor(socketId, collaborator);

              return (
                <div
                  key={socketId}
                  className={clsx("CollaboratorPanel__item", {
                    "CollaboratorPanel__item--following": isFollowing,
                    "CollaboratorPanel__item--in-call": collaborator.isInCall,
                  })}
                >
                  <div className="CollaboratorPanel__item-info">
                    <Avatar
                      color={background}
                      onClick={() => handleFollowCollaborator(socketId, collaborator)}
                      name={collaborator.username || ""}
                      src={collaborator.avatarUrl}
                      className="CollaboratorPanel__avatar"
                    />
                    <div className="CollaboratorPanel__item-details">
                      <div className="CollaboratorPanel__item-name">
                        {collaborator.username}
                      </div>
                      <div className="CollaboratorPanel__item-status">
                        {collaborator.userState === "active" ? "Online" : "Idle"}
                      </div>
                    </div>
                  </div>

                  <div className="CollaboratorPanel__item-actions">
                    {isFollowing && (
                      <Tooltip label="Following">
                        <div className="CollaboratorPanel__following-icon">
                          {eyeIcon}
                        </div>
                      </Tooltip>
                    )}
                    {isAdmin && onKick && (
                      <Tooltip label="Remove user">
                        <button
                          className="CollaboratorPanel__kick-button"
                          onClick={() => onKick(socketId)}
                          aria-label="Remove user"
                        >
                          {TrashIcon}
                        </button>
                      </Tooltip>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Island>
    </div>
  );
};

