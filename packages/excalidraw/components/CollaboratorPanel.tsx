import React, { useState } from "react";
import clsx from "clsx";

import { getClientColor, getNameInitial } from "../clients";
import { t } from "../i18n";
import { Avatar } from "./Avatar";
import { Island } from "./Island";
import { Button } from "./Button";
import { ScrollableList } from "./ScrollableList";
import { share, TrashIcon, eyeIcon } from "./icons";

import type { Collaborator, SocketId } from "../types";

import "./CollaboratorPanel.scss";

export type CollaboratorPanelProps = {
  collaborators: Map<SocketId, Collaborator>;
  userToFollow: SocketId | null;
  currentUserSocketId?: SocketId;
  onFollowCollaborator: (socketId: SocketId) => void;
  onKickCollaborator?: (socketId: SocketId) => void;
  onShareSession?: () => void;
  isAdmin?: boolean;
  className?: string;
};

export const CollaboratorPanel = ({
  collaborators,
  userToFollow,
  currentUserSocketId,
  onFollowCollaborator,
  onKickCollaborator,
  onShareSession,
  isAdmin = false,
  className,
}: CollaboratorPanelProps) => {
  const [hoveredSocketId, setHoveredSocketId] = useState<SocketId | null>(null);

  const collaboratorsList = Array.from(collaborators.entries())
    .filter(([socketId]) => socketId !== currentUserSocketId)
    .map(([socketId, collaborator]) => ({ socketId, ...collaborator }));

  const getOnlineStatus = (collaborator: Collaborator) => {
    if (!collaborator.userState) {
      return "active";
    }
    return collaborator.userState.toLowerCase();
  };

  const renderCollaboratorItem = (
    socketId: SocketId,
    collaborator: Collaborator,
  ) => {
    const isFollowing = userToFollow === socketId;
    const isHovered = hoveredSocketId === socketId;
    const onlineStatus = getOnlineStatus(collaborator);
    const background = getClientColor(socketId, collaborator);

    return (
      <div
        key={socketId}
        className={clsx("CollaboratorPanel__item", {
          "is-following": isFollowing,
          "is-hovered": isHovered,
        })}
        onMouseEnter={() => setHoveredSocketId(socketId)}
        onMouseLeave={() => setHoveredSocketId(null)}
      >
        <div
          className="CollaboratorPanel__item-avatar"
          onClick={() => onFollowCollaborator(socketId)}
          role="button"
          tabIndex={0}
          aria-label={`Follow ${collaborator.username || "collaborator"}`}
        >
          <Avatar
            color={background}
            onClick={() => {}}
            name={collaborator.username || ""}
            src={collaborator.avatarUrl}
          />
          <div
            className={clsx("CollaboratorPanel__status-indicator", {
              [`status-${onlineStatus}`]: true,
            })}
            title={onlineStatus}
          />
        </div>

        <div className="CollaboratorPanel__item-info">
          <div className="CollaboratorPanel__item-name">
            {collaborator.username || "Anonymous"}
          </div>
          <div className="CollaboratorPanel__item-status">
            {onlineStatus}
          </div>
        </div>

        <div className="CollaboratorPanel__item-actions">
          {isFollowing && (
            <div
              className="CollaboratorPanel__following-indicator"
              title="Following"
            >
              {eyeIcon}
            </div>
          )}
          {isAdmin && onKickCollaborator && (
            <button
              className="CollaboratorPanel__kick-button"
              onClick={() => onKickCollaborator(socketId)}
              title="Remove collaborator"
              aria-label={`Remove ${collaborator.username || "collaborator"}`}
            >
              {TrashIcon}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <Island className={clsx("CollaboratorPanel", className)} padding={2}>
      <div className="CollaboratorPanel__header">
        <h3 className="CollaboratorPanel__title">
          Collaborators ({collaboratorsList.length})
        </h3>
        {onShareSession && (
          <Button
            className="CollaboratorPanel__share-button"
            onSelect={onShareSession}
          >
            {share}
            <span>Share</span>
          </Button>
        )}
      </div>

      <ScrollableList
        className="CollaboratorPanel__list"
        placeholder="No collaborators yet"
      >
        {collaboratorsList.length > 0
          ? collaboratorsList.map(({ socketId, ...collaborator }) =>
              renderCollaboratorItem(socketId, collaborator),
            )
          : []}
      </ScrollableList>
    </Island>
  );
};

