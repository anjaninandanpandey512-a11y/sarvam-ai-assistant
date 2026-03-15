import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useIsRegistered() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isRegistered"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isRegistered();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllLanguages() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["languages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLanguages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetApiKey() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (key: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.setApiKey(key);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isRegistered"] });
    },
  });
}

export function useSarvamChat() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      message,
      language,
    }: { message: string; language: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.sarvamChat(message, language);
    },
  });
}

export function useSarvamTranslate() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      text,
      sourceLang,
      targetLang,
    }: {
      text: string;
      sourceLang: string;
      targetLang: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.sarvamTranslate(text, sourceLang, targetLang);
    },
  });
}

export function useRegister() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      username,
      language,
    }: { username: string; language: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.register(username, language);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isRegistered"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
