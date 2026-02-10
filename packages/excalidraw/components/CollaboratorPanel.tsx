import clsx from "clsx";
import React, { useCallback, useState } from "react";

import { UserIdleState } from "@excalidraw/common";

import { getClientColor } from "../clients";
import { useExcalidrawActionManager } from "./App";
import { Avatar } from "./Avatar";

import type { Collaborator, SocketId } from "../types";

type CollaboratorPanelProps = {
  collaborators: Map<SocketId, Collaborator>;
  userToFollow: SocketId | null;
  sessionUrl: string;
  isAdmin?: boolean;
  onKick?: (socketId: SocketId) => void;
};

const getOnlineStatus = (
  collaborator: Collaborator,
): "online" | "idle" | "away" => {
  if (
    collaborator.userState === UserIdleState.IDLE
  ) {
    return "idle";
  }
  if (
    collaborator.userState === UserIdleState.AWAY
  ) {
    return "away";
  }
  return "online";
};

const STATUS_COLORS: Record<"online" | "idle" | "away", string> = {
  online: "#4CAF50",
  idle: "#FFC107",
  away: "#9E9E9E",
};

export const CollaboratorPanel = React.memo(
  ({
    collaborators,
    userToFollow,
    sessionUrl,
    isAdmin = false,
    onKick,
  }: CollaboratorPanelProps) => {
    const actionManager = useExcalidrawActionManager();
    const [shareLabel, setShareLabel] = useState("Share");

    const handleShare = useCallback(async () => {
      try {
        await navigator.clipboard.writeText(sessionUrl);
        setShareLabel("Copied!");
        setTimeout(() => setShareLabel("Share"), 2000);
      } catch {
        setShareLabel("Failed");
        setTimeout(() => setShareLabel("Share"), 2000);
      }
    }, [sessionUrl]);

    const collaboratorEntries = Array.from(collaborators.entries());

    return (
      <div className="CollaboratorPanel">
        <div className="CollaboratorPanel__header">
          <span className="CollaboratorPanel__title">
            Collaborators ({collaboratorEntries.length})
          </span>
          <button
            className="CollaboratorPanel__share-button"
            type="button"
            onClick={handleShare}
          >
            {shareLabel}
          </button>
        </div>
        <div className="CollaboratorPanel__list">
          {collaboratorEntries.map(([socketId, collaborator]) => {
            const status = getOnlineStatus(collaborator);
            const background = getClientColor(socketId, collaborator);
            const isFollowed = socketId === userToFollow;

            return (
              <div
                key={socketId}
                className={clsx("CollaboratorPanel__item", {
                  "CollaboratorPanel__item--followed": isFollowed,
                  "CollaboratorPanel__item--current":
                    collaborator.isCurrentUser,
                })}
              >
                <div
                  className="CollaboratorPanel__avatar-wrapper"
                  onClick={() => {
                    actionManager.executeAction(
                      actionManager.actions.goToCollaborator,
                      "api",
                      collaborator,
                    );
                  }}
                  title={`Follow ${collaborator.username || "Unknown"}`}
                >
                  <Avatar
                    color={background}
                    onClick={() => {}}
                    name={collaborator.username || ""}
                    src={collaborator.avatarUrl}
                  />
                  <span
                    className="CollaboratorPanel__status-dot"
                    style={{ backgroundColor: STATUS_COLORS[status] }}
                    title={status}
                  />
                </div>
                <div className="CollaboratorPanel__info">
                  <span className="CollaboratorPanel__name">
                    {collaborator.username || "Unknown"}
                    {collaborator.isCurrentUser && " (you)"}
                  </span>
                  <span
                    className={clsx(
                      "CollaboratorPanel__status-label",
                      `CollaboratorPanel__status-label--${status}`,
                    )}
                  >
                    {status}
                  </span>
                </div>
                {isFollowed && (
                  <span className="CollaboratorPanel__following-badge">
                    Following
                  </span>
                )}
                {isAdmin &&
                  !collaborator.isCurrentUser &&
                  onKick && (
                    <button
                      className="CollaboratorPanel__kick-button"
                      type="button"
                      onClick={() => onKick(socketId)}
                      title={`Remove ${collaborator.username || "user"}`}
                    >
                      Kick
                    </button>
                  )}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

