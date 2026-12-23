export function useLocalizedTitle(key: string): void {
  const { t } = useI18n()
  useHead({ title: computed(() => t(key)) })
}
