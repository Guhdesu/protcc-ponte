import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="mx-auto max-w-lg py-10 text-center">
      <p className="rotulo-mono text-verde-700">Erro 404</p>
      <h1 className="mt-1 text-3xl font-extrabold text-grafite-900">Página não encontrada</h1>
      <p className="mt-2 text-sm text-aco">O endereço não existe ou o TCC/etapa que você procura não está disponível para o seu perfil.</p>
      <Link href="/" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-verde-900 px-5 text-sm font-semibold text-white hover:bg-verde-700">
        Voltar ao painel
      </Link>
    </div>
  );
}
