# Registro seguro de uso do simulador

O botão de salvar projeção deve chamar o RPC específico abaixo, em vez de
`complete_learning_mission('simulator_used')`:

```ts
const { data, error } = await supabase.rpc("record_simulator_usage", {
  p_monthly_spend: simulatorSpend,
  p_points_per_currency: simulatorMultiplier,
});
```

Parâmetros válidos: gasto mensal inteiro entre 500 e 12000, em incrementos de
100; multiplicador exatamente `1`, `1.5`, `2.2` ou `3`. O banco valida o
entitlement ativo, calcula `projected_points` e registra o primeiro uso por
conta. A missão concede 100 XP uma única vez.

O retorno tem o mesmo shape consumido por `MissionCompletion`:

```ts
{
  mission_key: "simulator_used",
  xp_earned: 100,
  completed_at: string,
  newly_completed: boolean
}
```

Repetir uma projeção válida após a missão já ter sido concluída retorna a
conclusão existente com `newly_completed: false`. Uma chamada inválida falha
com `invalid_simulator_projection`; ausência de acesso falha com
`course_access_required`. O RPC genérico `complete_learning_mission` rejeita
novas conclusões `simulator_used`; registros existentes permanecem consultáveis.

Esse contrato valida a projeção e os valores do formulário no servidor; não
prova intenção humana nem impede que um cliente autenticado invoque o RPC
diretamente com uma projeção válida. Isso é equivalente a submeter o cálculo
pela interface, e a recompensa continua limitada a uma ocorrência por conta.
