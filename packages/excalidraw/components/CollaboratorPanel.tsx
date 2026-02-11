import React, { useState } from "react";
import clsx from "clsx";

import type { Collaborator, SocketId } from "../types";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { Island } from "./Island";
import { share, CloseIcon } from "./icons";
import { t } from "../i18n";

import "./CollaboratorPanel.scss";

export type CollaboratorPanelProps = {
  collaborators: Map<SocketId, Collaborator>;
  userToFollow: SocketId | null;
  onFollowCollaborator: (socketId: SocketId) => void;
  onShareClick: () => void;
  onKickCollaborator?: (socketId: SocketId) => void;
  isAdmin?: boolean;
  sessionUrl?: string;
};

export const CollaboratorPanel: React.FC<CollaboratorPanelProps> = ({
  collaborators,
  userToFollow,
  onFollowCollaborator,
  onShareClick,
  onKickCollaborator,
  isAdmin = false,
  sessionUrl,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleShareClick = () => {
    if (sessionUrl) {
      navigator.clipboard.writeText(sessionUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
    onShareClick();
  };

  const handleKick = (socketId: SocketId, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onKickCollaborator) {
      onKickCollaborator(socketId);
    }
  };

  const collaboratorsList = Array.from(collaborators.entries()).filter(
    ([_, collaborator]) => !collaborator.isCurrentUser,
  );

  return (
    <Island className="CollaboratorPanel">
      <div className="CollaboratorPanel__header">
        <h3 className="CollaboratorPanel__title">
          {t("labels.collaborators")} ({collaboratorsList.length})
        </h3>
        <Button
          className="CollaboratorPanel__share-button"
          onSelect={handleShareClick}
        >
          {share}
          <span className="CollaboratorPanel__share-text">
            {copiedUrl ? t("toast.copyToClipboard") : t("labels.share")}
          </span>
        </Button>
      </div>

      <div className="CollaboratorPanel__list">
        {collaboratorsList.length === 0 ? (
          <div className="CollaboratorPanel__empty">
            {t("userList.empty")}
          </div>
        ) : (
          collaboratorsList.map(([socketId, collaborator]) => {
            const isFollowing = userToFollow === socketId;
            const isOnline = collaborator.userState !== "idle";

            return (
              <div
                key={socketId}
                className={clsx("CollaboratorPanel__item", {
                  "CollaboratorPanel__item--following": isFollowing,
                })}
                onClick={() => onFollowCollaborator(socketId)}
              >
                <div className="CollaboratorPanel__avatar-wrapper">
                  <Avatar
                    color={collaborator.color?.background || "#000"}
                    name={collaborator.username || "Anonymous"}
                    src={collaborator.avatarUrl}
                    onClick={() => {}}
                    className="CollaboratorPanel__avatar"
                  />
                  <span
                    className={clsx("CollaboratorPanel__status", {
                      "CollaboratorPanel__status--online": isOnline,
                    })}
                  />
                </div>

                <div className="CollaboratorPanel__info">
                  <div className="CollaboratorPanel__name">
                    {collaborator.username || "Anonymous"}
                  </div>
                  {isFollowing && (
                    <div className="CollaboratorPanel__following-badge">
                      {t("userList.hint.followStatus")}
                    </div>
                  )}
                </div>

                {isAdmin && onKickCollaborator && (
                  <button
                    className="CollaboratorPanel__kick-button"
                    onClick={(e) => handleKick(socketId, e)}
                    aria-label="Remove collaborator"
                  >
                    {CloseIcon}
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </Island>
  );
};

