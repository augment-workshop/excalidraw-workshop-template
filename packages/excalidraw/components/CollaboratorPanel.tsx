import clsx from "clsx";
import React, { useCallback, useEffect, useRef, useState } from "react";

import { isShallowEqual, UserIdleState } from "@excalidraw/common";

import { getClientColor } from "../clients";
import { t } from "../i18n";
import { useExcalidrawActionManager } from "./App";
import { Avatar } from "./Avatar";

import type { Collaborator, SocketId } from "../types";

import "./CollaboratorPanel.scss";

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
  if (collaborator.userState === UserIdleState.IDLE) {
    return "idle";
  }
  if (collaborator.userState === UserIdleState.AWAY) {
    return "away";
  }
  return "online";
};

const STATUS_COLORS: Record<"online" | "idle" | "away", string> = {
  online: "#4CAF50",
  idle: "#FFC107",
  away: "#9E9E9E",
};

const collaboratorPanelComparatorKeys = [
  "collaborators",
  "userToFollow",
  "sessionUrl",
  "isAdmin",
  "onKick",
] as const;

export const CollaboratorPanel = React.memo(
  ({
    collaborators,
    userToFollow,
    sessionUrl,
    isAdmin = false,
    onKick,
  }: CollaboratorPanelProps) => {
    const actionManager = useExcalidrawActionManager();
    const [shareLabel, setShareLabel] = useState(t("collaboratorPanel.share"));
    const shareTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (shareTimerRef.current) {
          clearTimeout(shareTimerRef.current);
        }
      };
    }, []);

    const handleShare = useCallback(async () => {
      try {
        await navigator.clipboard.writeText(sessionUrl);
        setShareLabel(t("collaboratorPanel.copied"));
        shareTimerRef.current = setTimeout(
          () => setShareLabel(t("collaboratorPanel.share")),
          2000,
        );
      } catch {
        setShareLabel(t("collaboratorPanel.failed"));
        shareTimerRef.current = setTimeout(
          () => setShareLabel(t("collaboratorPanel.share")),
          2000,
        );
      }
    }, [sessionUrl]);

    const collaboratorEntries = Array.from(collaborators.entries());

    return (
      <div className="CollaboratorPanel">
        <div className="CollaboratorPanel__header">
          <span className="CollaboratorPanel__title">
            {t("collaboratorPanel.title", {
              count: String(collaboratorEntries.length),
            })}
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
            const color = getClientColor(socketId, collaborator);
            const isFollowed = socketId === userToFollow;
            const name =
              collaborator.username || t("collaboratorPanel.unknown");

            return (
              <div
                key={socketId}
                className={clsx("CollaboratorPanel__item", {
                  "CollaboratorPanel__item--followed": isFollowed,
                  "CollaboratorPanel__item--current":
                    collaborator.isCurrentUser,
                })}
              >
                <button
                  className="CollaboratorPanel__avatar-wrapper"
                  type="button"
                  onClick={() => {
                    actionManager.executeAction(
                      actionManager.actions.goToCollaborator,
                      "api",
                      collaborator,
                    );
                  }}
                  title={t("collaboratorPanel.followUser", { name })}
                >
                  <Avatar
                    color={color}
                    onClick={() => {
                      // no-op: click is handled by the parent button
                    }}
                    name={collaborator.username || ""}
                    src={collaborator.avatarUrl}
                  />
                  <span
                    className="CollaboratorPanel__status-dot"
                    style={{ backgroundColor: STATUS_COLORS[status] }}
                    title={t(`collaboratorPanel.status.${status}`)}
                  />
                </button>
                <div className="CollaboratorPanel__info">
                  <span className="CollaboratorPanel__name">
                    {name}
                    {collaborator.isCurrentUser &&
                      ` ${t("collaboratorPanel.you")}`}
                  </span>
                  <span
                    className={clsx(
                      "CollaboratorPanel__status-label",
                      `CollaboratorPanel__status-label--${status}`,
                    )}
                  >
                    {t(`collaboratorPanel.status.${status}`)}
                  </span>
                </div>
                {isFollowed && (
                  <span className="CollaboratorPanel__following-badge">
                    {t("collaboratorPanel.following")}
                  </span>
                )}
                {isAdmin &&
                  !collaborator.isCurrentUser &&
                  onKick && (
                    <button
                      className="CollaboratorPanel__kick-button"
                      type="button"
                      onClick={() => onKick(socketId)}
                      title={t("collaboratorPanel.removeUser", { name })}
                    >
                      {t("collaboratorPanel.kick")}
                    </button>
                  )}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
  (prev, next) =>
    isShallowEqual(
      prev as any,
      next as any,
      collaboratorPanelComparatorKeys as any,
    ),
);

CollaboratorPanel.displayName = "CollaboratorPanel";

