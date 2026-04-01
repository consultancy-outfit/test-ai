# Skill: Add AI Model

Add a new model to the TestAi marketplace.

## Steps

1. Open `lib/models-db.ts`
2. Add an entry to the `allModels` array following this shape:
```typescript
{
  id: 'provider-modelname',
  name: 'Model Display Name',
  provider: 'ProviderName',
  category: 'text' | 'image' | 'audio' | 'video' | 'code' | 'multimodal',
  description: 'One sentence description',
  badge: 'Optional badge like "New" or "Featured"',
  capabilities: ['cap1', 'cap2'],
  contextWindow: '200K',
  pricing: { input: '$X/M tokens', output: '$X/M tokens', free: true/false },
  rating: 4.8,
  reviews: 142,
  tags: ['fast', 'reasoning'],
  lab: 'ProviderName',
  featured: true/false,
  trending: true/false,
}
```
3. No other files need changing — the marketplace API auto-reads `allModels`
