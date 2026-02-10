import React from "react";
import { vi } from "vitest";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import { UserIdleState } from "@excalidraw/common";

import type { Collaborator, SocketId } from "../types";

const mockExecuteAction = vi.fn();

vi.mock("../components/App", async (importOriginal) => {
  const mod = (await importOriginal()) as Record<string, unknown>;
  return {
    ...mod,
    useExcalidrawActionManager: () => ({
      executeAction: mockExecuteAction,
      actions: {
        goToCollaborator: { name: "goToCollaborator" },
      },
    }),
  };
});

// Import after vi.mock so the mock is applied
import { CollaboratorPanel } from "../components/CollaboratorPanel";

const makeCollaborator = (
  overrides: Partial<Collaborator> = {},
): Collaborator => ({
  username: "Alice",
  avatarUrl: "https://example.com/alice.png",
  userState: UserIdleState.ACTIVE,
  isCurrentUser: false,
  ...overrides,
});

const makeCollaborators = (
  entries: Array<[string, Partial<Collaborator>]>,
): Map<SocketId, Collaborator> => {
  const map = new Map<SocketId, Collaborator>();
  for (const [id, overrides] of entries) {
    map.set(id as SocketId, makeCollaborator(overrides));
  }
  return map;
};

describe("CollaboratorPanel", () => {
  beforeEach(() => {
    mockExecuteAction.mockClear();
  });

  it("renders collaborator names and count", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Alice" }],
      ["socket2", { username: "Bob" }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
      />,
    );

    expect(screen.getByText(/Collaborators \(2\)/)).toBeTruthy();
    expect(screen.getByText("Alice")).toBeTruthy();
    expect(screen.getByText("Bob")).toBeTruthy();
  });

  it("shows '(you)' suffix for current user", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Alice", isCurrentUser: true }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
      />,
    );

    expect(screen.getByText(/Alice/)).toBeTruthy();
    expect(screen.getByText(/\(you\)/)).toBeTruthy();
  });

  it("displays correct online status based on userState", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Active User", userState: UserIdleState.ACTIVE }],
      ["socket2", { username: "Idle User", userState: UserIdleState.IDLE }],
      ["socket3", { username: "Away User", userState: UserIdleState.AWAY }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
      />,
    );

    const statusLabels = document.querySelectorAll(
      ".CollaboratorPanel__status-label",
    );
    const statusTexts = Array.from(statusLabels).map(
      (el) => el.textContent,
    );
    expect(statusTexts).toContain("online");
    expect(statusTexts).toContain("idle");
    expect(statusTexts).toContain("away");
  });

  it("calls goToCollaborator action when clicking avatar", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Alice" }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
      />,
    );

    const avatarWrapper = document.querySelector(
      ".CollaboratorPanel__avatar-wrapper",
    )!;
    fireEvent.click(avatarWrapper);

    expect(mockExecuteAction).toHaveBeenCalledWith(
      { name: "goToCollaborator" },
      "api",
      expect.objectContaining({ username: "Alice" }),
    );
  });

  it("shows 'Following' badge when a user is being followed", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Alice" }],
      ["socket2", { username: "Bob" }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={"socket1" as SocketId}
        sessionUrl="https://example.com/session/123"
      />,
    );

    const followingBadges = document.querySelectorAll(
      ".CollaboratorPanel__following-badge",
    );
    expect(followingBadges.length).toBe(1);
    expect(followingBadges[0]!.textContent).toBe("Following");
  });

  it("copies session URL to clipboard when Share button is clicked", async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText: writeTextMock },
    });

    const collaborators = makeCollaborators([
      ["socket1", { username: "Alice" }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/abc"
      />,
    );

    const shareButton = screen.getByText("Share");
    await act(async () => {
      fireEvent.click(shareButton);
    });

    expect(writeTextMock).toHaveBeenCalledWith(
      "https://example.com/session/abc",
    );

    await waitFor(() => {
      expect(screen.getByText("Copied!")).toBeTruthy();
    });
  });

  it("does NOT show Kick button when isAdmin is false", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Alice" }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
        isAdmin={false}
        onKick={vi.fn()}
      />,
    );

    expect(document.querySelector(".CollaboratorPanel__kick-button")).toBeNull();
  });

  it("shows Kick button for non-current users when isAdmin is true", () => {
    const onKick = vi.fn();
    const collaborators = makeCollaborators([
      ["socket1", { username: "Me", isCurrentUser: true }],
      ["socket2", { username: "Other User", isCurrentUser: false }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
        isAdmin={true}
        onKick={onKick}
      />,
    );

    const kickButtons = document.querySelectorAll(
      ".CollaboratorPanel__kick-button",
    );
    // Only 1 kick button — for "Other User", not for "Me"
    expect(kickButtons.length).toBe(1);

    fireEvent.click(kickButtons[0]!);

    expect(onKick).toHaveBeenCalledWith("socket2");
  });

  it("renders status dots with correct colors", () => {
    const collaborators = makeCollaborators([
      ["socket1", { username: "Online", userState: UserIdleState.ACTIVE }],
      ["socket2", { username: "Idle", userState: UserIdleState.IDLE }],
      ["socket3", { username: "Away", userState: UserIdleState.AWAY }],
    ]);

    render(
      <CollaboratorPanel
        collaborators={collaborators}
        userToFollow={null}
        sessionUrl="https://example.com/session/123"
      />,
    );

    const dots = document.querySelectorAll(".CollaboratorPanel__status-dot");
    expect(dots.length).toBe(3);

    const colors = Array.from(dots).map(
      (dot) => (dot as HTMLElement).style.backgroundColor,
    );
    // online=#4CAF50, idle=#FFC107, away=#9E9E9E
    expect(colors).toContain("rgb(76, 175, 80)");   // #4CAF50
    expect(colors).toContain("rgb(255, 193, 7)");    // #FFC107
    expect(colors).toContain("rgb(158, 158, 158)");  // #9E9E9E
  });
});

