"use client";

import type { UseChatHelpers } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import equal from "fast-deep-equal";
import { nanoid } from "nanoid";
import {
  type ChangeEvent,
  type Dispatch,
  memo,
  type SetStateAction,
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import useSWR from "swr";
import { useLocalStorage, useWindowSize } from "usehooks-ts";
import { saveChatModelAsCookie } from "@/app/(chat)/actions";
import { useArtifact } from "@/hooks/use-artifact";
import { useAvailableModels } from "@/hooks/use-available-models";
import { FREE_TIER_MODEL_IDS } from "@/lib/ai/entitlements";
import {
  getModelTools,
  getToolDisplayName,
  getToolIcon,
  type ModelTool,
} from "@/lib/ai/model-tools";
import { chatModels } from "@/lib/ai/models";
import { myProvider } from "@/lib/ai/providers";
import { decideSubmit } from "@/lib/chat-send-queue";
import type { Attachment, ChatMessage } from "@/lib/types";
import type { AppUsage } from "@/lib/usage";
import { cn } from "@/lib/utils";
import type { ArtifactKind } from "./artifact";
import { Context } from "./elements/context";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
} from "./elements/prompt-input";
import {
  ArrowUpIcon,
  BotIcon,
  CpuIcon,
  GlobeIcon,
  PaperclipIcon,
  SparklesIcon,
  StopIcon,
} from "./icons";
import { PreviewAttachment } from "./preview-attachment";
import { PromptLibraryModal } from "./prompt-library-modal";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { VisibilitySelector, type VisibilityType } from "./visibility-selector";
import { VoiceRecorderButton } from "./voice-recorder-button";

function PureMultimodalInput({
  chatId,
  input,
  setInput,
  status,
  stop,
  attachments,
  setAttachments,
  messages: _messages,
  setMessages,
  sendMessage,
  className,
  selectedVisibilityType: _selectedVisibilityType,
  selectedModelId,
  onModelChange,
  usage,
  onTyping,
}: {
  chatId: string;
  input: string;
  setInput: Dispatch<SetStateAction<string>>;
  status: UseChatHelpers<ChatMessage>["status"];
  stop: () => void;
  attachments: Attachment[];
  setAttachments: Dispatch<SetStateAction<Attachment[]>>;
  messages: UIMessage[];
  setMessages: UseChatHelpers<ChatMessage>["setMessages"];
  sendMessage: UseChatHelpers<ChatMessage>["sendMessage"];
  className?: string;
  selectedVisibilityType: VisibilityType;
  selectedModelId: string;
  onModelChange?: (modelId: string) => void;
  usage?: AppUsage;
  onTyping?: () => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { width } = useWindowSize();
  const [agentMode, setAgentMode] = useLocalStorage("agent-mode", false);
  const [webSearchEnabled, setWebSearchEnabled] = useLocalStorage(
    "web-search-enabled",
    true
  );

  const adjustHeight = useCallback(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "44px";
    }
  }, []);

  useEffect(() => {
    if (textareaRef.current) {
      adjustHeight();
    }
  }, [adjustHeight]);

  const resetHeight = useCallback(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "44px";
    }
  }, []);

  const [localStorageInput, setLocalStorageInput] = useLocalStorage(
    "input",
    ""
  );

  useEffect(() => {
    if (textareaRef.current) {
      const domValue = textareaRef.current.value;
      // Prefer DOM value over localStorage to handle hydration
      const finalValue = domValue || localStorageInput || "";
      setInput(finalValue);
      adjustHeight();
    }
    // Only run once after hydration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adjustHeight, localStorageInput, setInput]);

  useEffect(() => {
    setLocalStorageInput(input);
  }, [input, setLocalStorageInput]);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    onTyping?.();
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadQueue, setUploadQueue] = useState<string[]>([]);

  const [queuedSend, setQueuedSend] = useState(false);

  const submitForm = useCallback(() => {
    setQueuedSend(false);
    window.history.replaceState({}, "", `/chat/${chatId}`);

    sendMessage(
      {
        role: "user",
        parts: [
          ...attachments.map((attachment) => ({
            type: "file" as const,
            url: attachment.url,
            name: attachment.name,
            mediaType: attachment.contentType,
          })),
          {
            type: "text",
            text: input,
          },
        ],
      },
      {
        body: {
          agentMode: agentMode || undefined,
          webSearchEnabled: webSearchEnabled || undefined,
        },
      }
    );

    setAttachments([]);
    setLocalStorageInput("");
    resetHeight();
    setInput("");

    if (width && width > 768) {
      textareaRef.current?.focus();
    }
  }, [
    input,
    setInput,
    attachments,
    sendMessage,
    setAttachments,
    setLocalStorageInput,
    width,
    chatId,
    resetHeight,
    agentMode,
    webSearchEnabled,
  ]);

  // Send a message that was typed while an answer was still being written.
  useEffect(() => {
    if (queuedSend && status === "ready") {
      submitForm();
    }
  }, [queuedSend, status, submitForm]);

  const uploadFile = useCallback(async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/files/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const { url, pathname, contentType } = data;

        return {
          url,
          name: pathname,
          contentType,
        };
      }
      const { error } = await response.json();
      toast.error(error);
    } catch (_error) {
      toast.error("Failed to upload file, please try again!");
    }
  }, []);

  const _modelResolver = useMemo(
    () => myProvider.languageModel(selectedModelId),
    [selectedModelId]
  );

  const contextProps = useMemo(
    () => ({
      usage,
    }),
    [usage]
  );

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files || []);

      setUploadQueue(files.map((file) => file.name));

      try {
        const uploadPromises = files.map((file) => uploadFile(file));
        const uploadedAttachments = await Promise.all(uploadPromises);
        const successfullyUploadedAttachments = uploadedAttachments.filter(
          (attachment) => attachment !== undefined
        );

        setAttachments((currentAttachments) => [
          ...currentAttachments,
          ...successfullyUploadedAttachments,
        ]);
      } catch (error) {
        console.error("Error uploading files!", error);
      } finally {
        setUploadQueue([]);
      }
    },
    [setAttachments, uploadFile]
  );

  return (
    <div className={cn("relative flex w-full flex-col gap-4", className)}>
      <input
        className="-top-4 -left-4 pointer-events-none fixed size-0.5 opacity-0"
        multiple
        onChange={handleFileChange}
        ref={fileInputRef}
        tabIndex={-1}
        type="file"
      />

      <PromptInput
        className="rounded-xl border border-border bg-background p-3 shadow-xs transition-all duration-200 focus-within:border-border hover:border-muted-foreground/50"
        onSubmit={(event) => {
          event.preventDefault();
          if (status === "streaming" || status === "submitted") {
            if (decideSubmit(status, input) === "queue") {
              setQueuedSend(true);
              toast.success(
                "Your message is kept and will be sent when the answer finishes."
              );
            }
          } else {
            submitForm();
          }
        }}
      >
        {(attachments.length > 0 || uploadQueue.length > 0) && (
          <div
            className="flex flex-row items-end gap-2 overflow-x-scroll"
            data-testid="attachments-preview"
          >
            {attachments.map((attachment) => (
              <PreviewAttachment
                attachment={attachment}
                key={attachment.url}
                onRemove={() => {
                  setAttachments((currentAttachments) =>
                    currentAttachments.filter((a) => a.url !== attachment.url)
                  );
                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                }}
              />
            ))}

            {uploadQueue.map((filename) => (
              <PreviewAttachment
                attachment={{
                  url: "",
                  name: filename,
                  contentType: "",
                }}
                isUploading={true}
                key={filename}
              />
            ))}
          </div>
        )}
        <div className="flex flex-row items-start gap-1 sm:gap-2">
          <PromptInputTextarea
            autoFocus
            className="grow resize-none border-0! border-none! bg-transparent p-2 text-sm outline-none ring-0 [-ms-overflow-style:none] [scrollbar-width:none] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 [&::-webkit-scrollbar]:hidden"
            data-testid="multimodal-input"
            disableAutoResize={true}
            maxHeight={200}
            minHeight={44}
            onChange={handleInput}
            placeholder="Send a message..."
            ref={textareaRef}
            rows={1}
            value={input}
          />{" "}
          <Context {...contextProps} />
        </div>
        <PromptInputToolbar className="!border-top-0 border-t-0! p-0 shadow-none dark:border-0 dark:border-transparent!">
          <PromptInputTools className="gap-0 sm:gap-0.5">
            <AttachmentsButton
              fileInputRef={fileInputRef}
              selectedModelId={selectedModelId}
              status={status}
            />
            <VoiceRecorderButton
              disabled={status !== "ready"}
              setInput={setInput}
            />
            <ModelSelectorCompact
              onModelChange={onModelChange}
              selectedModelId={selectedModelId}
            />
            <VisibilitySelector
              chatId={chatId}
              selectedVisibilityType={_selectedVisibilityType}
            />
            <WebSearchButton
              setWebSearchEnabled={setWebSearchEnabled}
              status={status}
              webSearchEnabled={webSearchEnabled}
            />
            <AgentModeButton
              agentMode={agentMode}
              setAgentMode={setAgentMode}
              status={status}
            />
            <CanvasModeButton chatId={chatId} status={status} />
            <PromptLibraryModal
              onSelect={(prompt, modelId) => {
                setInput(prompt);
                if (modelId) {
                  onModelChange?.(modelId);
                  saveChatModelAsCookie(modelId);
                }
              }}
            />
          </PromptInputTools>

          {status === "submitted" ? (
            <StopButton setMessages={setMessages} stop={stop} />
          ) : (
            <PromptInputSubmit
              className="size-8 rounded-full bg-primary text-primary-foreground transition-colors duration-200 hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground"
              disabled={!input.trim() || uploadQueue.length > 0}
              status={status}
            >
              <ArrowUpIcon size={14} />
            </PromptInputSubmit>
          )}
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
}

export const MultimodalInput = memo(
  PureMultimodalInput,
  (prevProps, nextProps) => {
    if (prevProps.input !== nextProps.input) {
      return false;
    }
    if (prevProps.status !== nextProps.status) {
      return false;
    }
    if (!equal(prevProps.attachments, nextProps.attachments)) {
      return false;
    }
    if (prevProps.selectedVisibilityType !== nextProps.selectedVisibilityType) {
      return false;
    }
    if (prevProps.selectedModelId !== nextProps.selectedModelId) {
      return false;
    }

    return true;
  }
);

function PureAgentModeButton({
  agentMode,
  setAgentMode,
  status,
}: {
  agentMode: boolean;
  setAgentMode: (value: boolean) => void;
  status: UseChatHelpers<ChatMessage>["status"];
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          className={cn(
            "aspect-square h-8 rounded-lg p-1 transition-colors",
            agentMode
              ? "bg-primary/10 text-primary hover:bg-primary/20"
              : "hover:bg-accent"
          )}
          data-testid="agent-mode-button"
          data-tour="deep-research"
          disabled={status !== "ready"}
          onClick={() => setAgentMode(!agentMode)}
          type="button"
          variant="ghost"
        >
          <BotIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">
        {agentMode ? "Deep Research: ON" : "Deep Research: OFF"} — AI chains
        multiple tools to research and write comprehensive answers
      </TooltipContent>
    </Tooltip>
  );
}

const AgentModeButton = memo(PureAgentModeButton);

function PureWebSearchButton({
  webSearchEnabled,
  setWebSearchEnabled,
  status,
}: {
  webSearchEnabled: boolean;
  setWebSearchEnabled: (value: boolean) => void;
  status: UseChatHelpers<ChatMessage>["status"];
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          className={cn(
            "aspect-square h-8 rounded-lg p-1 transition-colors",
            webSearchEnabled
              ? "bg-primary/10 text-primary hover:bg-primary/20"
              : "hover:bg-accent"
          )}
          data-testid="web-search-button"
          disabled={status !== "ready"}
          onClick={() => setWebSearchEnabled(!webSearchEnabled)}
          type="button"
          variant="ghost"
        >
          <GlobeIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">
        {webSearchEnabled ? "Web Search: ON" : "Web Search: OFF"} — AI can
        search the web for current information
      </TooltipContent>
    </Tooltip>
  );
}

const WebSearchButton = memo(PureWebSearchButton);

function PureCanvasModeButton({
  chatId,
  status,
}: {
  chatId: string;
  status: UseChatHelpers<ChatMessage>["status"];
}) {
  const { setArtifact } = useArtifact();

  const openCanvas = async (kind: ArtifactKind) => {
    const id = nanoid();
    try {
      await fetch(`/api/document?id=${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content:
            kind === "code"
              ? "// Start coding here\n"
              : kind === "mermaid"
                ? "graph TD\n    A[Start] --> B[End]"
                : kind === "html"
                  ? '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Untitled</title>\n  <style></style>\n</head>\n<body>\n  <script></script>\n</body>\n</html>'
                  : kind === "slides"
                    ? "## New Presentation\n\nSubtitle here"
                    : kind === "notebook"
                      ? JSON.stringify({
                          cells: [
                            {
                              type: "markdown",
                              content: "# Notebook\n\nStart adding cells...",
                            },
                          ],
                        })
                      : "",
          title:
            kind === "code"
              ? "Untitled Code"
              : kind === "sheet"
                ? "Untitled Sheet"
                : kind === "mermaid"
                  ? "Untitled Diagram"
                  : kind === "html"
                    ? "Untitled HTML"
                    : kind === "slides"
                      ? "Untitled Presentation"
                      : kind === "notebook"
                        ? "Untitled Notebook"
                        : "Untitled Document",
          kind,
        }),
      });
      setArtifact({
        documentId: id,
        kind,
        title:
          kind === "code"
            ? "Untitled Code"
            : kind === "sheet"
              ? "Untitled Sheet"
              : kind === "mermaid"
                ? "Untitled Diagram"
                : kind === "html"
                  ? "Untitled HTML"
                  : kind === "slides"
                    ? "Untitled Presentation"
                    : kind === "notebook"
                      ? "Untitled Notebook"
                      : "Untitled Document",
        content:
          kind === "code"
            ? "// Start coding here\n"
            : kind === "mermaid"
              ? "graph TD\n    A[Start] --> B[End]"
              : kind === "html"
                ? '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Untitled</title>\n</head>\n<body>\n</body>\n</html>'
                : kind === "slides"
                  ? "## New Presentation\n\nSubtitle here"
                  : kind === "notebook"
                    ? JSON.stringify({
                        cells: [
                          {
                            type: "markdown",
                            content: "# Notebook\n\nStart adding cells...",
                          },
                        ],
                      })
                    : "",
        status: "idle",
        isVisible: true,
        boundingBox: { top: 0, left: 0, width: 0, height: 0 },
      });
    } catch {
      toast.error("Failed to open canvas");
    }
  };

  return (
    <Tooltip>
      <DropdownMenu>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button
              className="aspect-square h-8 rounded-lg p-1 transition-colors hover:bg-accent"
              data-testid="canvas-mode-button"
              disabled={status !== "ready"}
              type="button"
              variant="ghost"
            >
              <CpuIcon size={16} />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <DropdownMenuContent side="top">
          <DropdownMenuItem onClick={() => openCanvas("text")}>
            Text Document
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openCanvas("code")}>
            Code Editor
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openCanvas("sheet")}>
            Spreadsheet
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openCanvas("mermaid")}>
            Diagram
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openCanvas("html")}>
            HTML Preview
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openCanvas("slides")}>
            Presentation
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openCanvas("notebook")}>
            Notebook
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="top">Open Canvas</TooltipContent>
    </Tooltip>
  );
}

const CanvasModeButton = memo(PureCanvasModeButton);

function PureAttachmentsButton({
  fileInputRef,
  status,
  selectedModelId,
}: {
  fileInputRef: React.MutableRefObject<HTMLInputElement | null>;
  status: UseChatHelpers<ChatMessage>["status"];
  selectedModelId: string;
}) {
  const isReasoningModel = selectedModelId === "chat-model-reasoning";

  return (
    <Button
      className="aspect-square h-8 rounded-lg p-1 transition-colors hover:bg-accent"
      data-testid="attachments-button"
      disabled={status !== "ready" || isReasoningModel}
      onClick={(event) => {
        event.preventDefault();
        fileInputRef.current?.click();
      }}
      variant="ghost"
    >
      <PaperclipIcon size={14} style={{ width: 14, height: 14 }} />
    </Button>
  );
}

const AttachmentsButton = memo(PureAttachmentsButton);

function PureModelSelectorCompact({
  selectedModelId,
  onModelChange,
}: {
  selectedModelId: string;
  onModelChange?: (modelId: string) => void;
}) {
  const [optimisticModelId, setOptimisticModelId] = useState(selectedModelId);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedToolFilters, setSelectedToolFilters] = useState<
    Set<ModelTool>
  >(new Set());
  const { models: dynamicModels } = useAvailableModels();

  const selectedModelRef = useCallback(
    (node: HTMLButtonElement | null) => {
      if (node && isOpen && !searchQuery) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            node.scrollIntoView({
              behavior: "smooth",
              block: "center",
              inline: "nearest",
            });
          }, 100);
        });
      }
    },
    [isOpen, searchQuery]
  );

  useEffect(() => {
    setOptimisticModelId(selectedModelId);
  }, [selectedModelId]);

  const { data: subData } = useSWR(
    "/api/subscription/status",
    async (url: string) => {
      const r = await fetch(url);
      if (!r.ok) {
        return null;
      }
      return r.json() as Promise<{ tier: string }>;
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 300_000,
      shouldRetryOnError: false,
    }
  );
  const userTier = subData?.tier ?? "free";
  const isFreeTier = userTier === "free";

  const allModels = useMemo(() => {
    if (dynamicModels.length === 0) {
      return chatModels;
    }
    const merged = [
      ...dynamicModels.map((m) => ({
        id: m.id,
        name: m.name,
        description: m.description,
        disabled: m.disabled,
        tags: m.tags,
        warning: m.warning,
      })),
      ...chatModels,
    ];
    const seen = new Set<string>();
    return merged.filter((m) => {
      if (seen.has(m.id)) {
        return false;
      }
      seen.add(m.id);
      return true;
    });
  }, [dynamicModels]);

  const allAvailableTools = useMemo(() => {
    const toolsSet = new Set<ModelTool>();
    for (const model of allModels) {
      const tools = getModelTools(model.id);
      for (const tool of tools) {
        toolsSet.add(tool);
      }
    }
    return Array.from(toolsSet);
  }, [allModels]);

  const filteredModels = useMemo(() => {
    let models = allModels;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const queryWords = query.split(/\s+/).filter((word) => word.length > 0);
      models = models.filter((model) => {
        const searchText = `${model.name} ${model.description}`.toLowerCase();
        return queryWords.every((word) => searchText.includes(word));
      });
    }

    if (selectedToolFilters.size > 0) {
      models = models.filter((model) => {
        const modelTools = getModelTools(model.id);
        return Array.from(selectedToolFilters).every((tool) =>
          modelTools.includes(tool)
        );
      });
    }

    return models;
  }, [allModels, searchQuery, selectedToolFilters]);

  const handleModelSelect = (modelId: string) => {
    setOptimisticModelId(modelId);
    onModelChange?.(modelId);
    startTransition(() => {
      saveChatModelAsCookie(modelId);
    });
    setIsOpen(false);
    setSearchQuery("");
    setSelectedToolFilters(new Set());
  };

  const toggleToolFilter = (tool: ModelTool) => {
    setSelectedToolFilters((prev) => {
      const newFilters = new Set(prev);
      if (newFilters.has(tool)) {
        newFilters.delete(tool);
      } else {
        newFilters.add(tool);
      }
      return newFilters;
    });
  };

  const selectedModel = useMemo(
    () => allModels.find((m) => m.id === optimisticModelId),
    [optimisticModelId, allModels]
  );

  return (
    <>
      <Button
        className="flex h-8 max-w-[140px] items-center gap-1.5 rounded-lg px-2 transition-colors hover:bg-accent sm:max-w-[200px]"
        data-tour="model-selector"
        onClick={() => setIsOpen(true)}
        type="button"
        variant="ghost"
      >
        <SparklesIcon size={14} />
        <span className="truncate font-medium text-muted-foreground text-xs">
          {selectedModel?.name || "Select Model"}
        </span>
      </Button>
      <Dialog onOpenChange={setIsOpen} open={isOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Select Model</DialogTitle>
            <DialogDescription className="text-foreground/70">
              Choose an AI model to use for your conversation
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <Input
              autoFocus
              className="w-full"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search models..."
              value={searchQuery}
            />

            {allAvailableTools.length > 0 && (
              <div className="flex flex-col gap-2">
                <div className="font-medium text-muted-foreground text-xs">
                  Filter by tools:
                </div>
                <div className="flex flex-wrap gap-2">
                  {allAvailableTools.map((tool) => (
                    <Badge
                      className={cn(
                        "cursor-pointer transition-colors",
                        selectedToolFilters.has(tool) &&
                          "bg-primary text-primary-foreground"
                      )}
                      key={tool}
                      onClick={() => toggleToolFilter(tool)}
                      variant={
                        selectedToolFilters.has(tool) ? "default" : "outline"
                      }
                    >
                      {(() => {
                        const Icon = getToolIcon(tool);
                        return <Icon className="mr-1 h-3 w-3" />;
                      })()}
                      {getToolDisplayName(tool)}
                    </Badge>
                  ))}
                  {selectedToolFilters.size > 0 && (
                    <Button
                      className="h-6 px-2 text-xs"
                      onClick={() => setSelectedToolFilters(new Set())}
                      size="sm"
                      variant="ghost"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </div>
            )}

            <div className="max-h-[400px] overflow-y-auto">
              <div className="flex flex-col gap-1">
                {filteredModels.map((model) => {
                  const modelTools = getModelTools(model.id);
                  const isPremium = !FREE_TIER_MODEL_IDS.includes(model.id);
                  const isModelDisabled = model.disabled === true;
                  const modelTags = model.tags;
                  const isExperimental = modelTags?.includes("experimental");
                  const modelWarning = model.warning;
                  const isAccessRestricted = isFreeTier && isPremium;
                  const isBlocked = isModelDisabled || isAccessRestricted;
                  const isActive = model.id === optimisticModelId && !isBlocked;

                  return (
                    <button
                      className={cn(
                        "flex w-full flex-col gap-2 rounded-lg p-3 text-left transition-colors",
                        isBlocked
                          ? "cursor-not-allowed opacity-60"
                          : "hover:bg-accent hover:text-accent-foreground",
                        isActive && "bg-accent text-accent-foreground"
                      )}
                      disabled={isBlocked}
                      key={model.id}
                      onClick={() => !isBlocked && handleModelSelect(model.id)}
                      ref={isActive ? selectedModelRef : null}
                      type="button"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="truncate font-medium text-sm">
                            {model.name}
                          </span>
                          {isExperimental && (
                            <Badge
                              className="h-4 shrink-0 border-amber-400 px-1 font-semibold text-[9px] text-amber-600 uppercase tracking-wide dark:text-amber-400"
                              variant="outline"
                            >
                              experimental
                            </Badge>
                          )}
                          {isPremium && !isExperimental && !isModelDisabled && (
                            <Badge
                              className="h-4 shrink-0 px-1 font-semibold text-[9px] uppercase tracking-wide"
                              variant="secondary"
                            >
                              Plus
                            </Badge>
                          )}
                          {isModelDisabled && (
                            <Badge
                              className="h-4 shrink-0 px-1 font-semibold text-[9px] uppercase tracking-wide"
                              variant="outline"
                            >
                              unavailable
                            </Badge>
                          )}
                        </div>
                        {isActive && (
                          <div className="size-2 shrink-0 rounded-full bg-accent-foreground" />
                        )}
                      </div>
                      {modelWarning && !isModelDisabled && (
                        <div className="text-[10px] text-amber-600 dark:text-amber-400">
                          ⚠ {modelWarning}
                        </div>
                      )}
                      <div
                        className={cn(
                          "text-xs leading-tight",
                          isActive
                            ? "text-accent-foreground/80"
                            : "text-foreground/60"
                        )}
                      >
                        {model.description}
                      </div>
                      {isAccessRestricted && !isModelDisabled && (
                        <a
                          className="text-[10px] text-primary underline"
                          href="/upgrade"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Upgrade to Pro to use this model →
                        </a>
                      )}
                      {isModelDisabled && (
                        <div className="text-[10px] text-muted-foreground">
                          Requires KRAIN environment configuration
                        </div>
                      )}
                      {modelTools.length > 0 && !isBlocked && (
                        <div className="flex flex-wrap gap-1">
                          {modelTools.map((tool) => (
                            <Badge
                              className={cn(
                                "h-5 px-1.5 text-[10px]",
                                isActive
                                  ? "bg-accent-foreground/20 text-accent-foreground"
                                  : "bg-muted text-muted-foreground"
                              )}
                              key={tool}
                              variant="secondary"
                            >
                              {(() => {
                                const Icon = getToolIcon(tool);
                                return <Icon className="mr-0.5 h-2.5 w-2.5" />;
                              })()}
                              {getToolDisplayName(tool)}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
                {filteredModels.length === 0 && (
                  <div className="py-8 text-center text-foreground/60 text-sm">
                    {selectedToolFilters.size > 0
                      ? "No models found with selected tools"
                      : "No models found"}
                  </div>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

const ModelSelectorCompact = memo(PureModelSelectorCompact);

function PureStopButton({
  stop,
  setMessages,
}: {
  stop: () => void;
  setMessages: UseChatHelpers<ChatMessage>["setMessages"];
}) {
  return (
    <Button
      className="size-7 rounded-full bg-foreground p-1 text-background transition-colors duration-200 hover:bg-foreground/90 disabled:bg-muted disabled:text-muted-foreground"
      data-testid="stop-button"
      onClick={(event) => {
        event.preventDefault();
        stop();
        setMessages((messages) => messages);
      }}
    >
      <StopIcon size={14} />
    </Button>
  );
}

const StopButton = memo(PureStopButton);
