import BaseMap from "@/components/map/BaseMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Sidebar from "./SideBar";
const page = () => {
    return (
        <div className="flex w-full h-screen">
            {/* SIDEBAR */}
            <Sidebar className="hidden lg:block" />


            {/* MAIN CONTENT */}
            <main className="flex-1 overflow-y-auto">
                <div className="grid grid-cols-12 gap-6 p-6 w-full">

                    {/* MAPA INTERATIVO */}
                    <div className="col-span-12 lg:col-span-8 h-fit bg-gray-100 rounded-2xl shadow flex items-center justify-center text-gray-500">
                        <BaseMap />
                    </div>


                    {/* CARDS PRINCIPAIS */}
                    <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
                        <Card className="rounded-2xl shadow">
                            <CardHeader>
                                <CardTitle>Trechos críticos detectados</CardTitle>
                            </CardHeader>
                            <CardContent className="h-20" />
                        </Card>


                        <Card className="rounded-2xl shadow">
                            <CardHeader>
                                <CardTitle>Trechos votados pela comunidade</CardTitle>
                            </CardHeader>
                            <CardContent className="h-20" />
                        </Card>


                        <Card className="rounded-2xl shadow">
                            <CardHeader>
                                <CardTitle>Score médio do corredor verde</CardTitle>
                            </CardHeader>
                            <CardContent className="h-20" />
                        </Card>


                        <Card className="rounded-2xl shadow">
                            <CardHeader>
                                <CardTitle>Redução térmica estimada</CardTitle>
                            </CardHeader>
                            <CardContent className="h-20" />
                        </Card>
                    </div>


                    {/* MÓDULO DE EXPLICABILIDADE DA IA */}
                    <div className="col-span-12 bg-white rounded-2xl shadow p-6">
                        <h2 className="text-xl font-semibold mb-2">Justificativa da IA</h2>
                        <p className="text-gray-600 mb-4">Por que este corredor foi priorizado?</p>
                        <div className="border rounded-xl p-4 text-gray-400 text-center">
                            Explicações da IA — aguardando dados
                        </div>
                    </div>


                    {/* SIMULADOR COP30 */}
                    <div className="col-span-12 bg-white rounded-2xl shadow p-6">
                        <h2 className="text-xl font-semibold mb-2">Simulador COP30</h2>
                        <p className="text-gray-600 mb-4">"O que fazer primeiro?"</p>
                        <div className="border rounded-xl p-4 text-gray-400 text-center">
                            Ranking de impacto — aguardando dados
                        </div>
                    </div>


                    {/* LISTA / TABELA */}
                    <div className="col-span-12 bg-white rounded-2xl shadow p-4">
                        <h2 className="text-xl font-semibold mb-4">Lista de Trechos</h2>
                        <div className="w-full border rounded-xl p-6 text-gray-400 text-center">
                            Tabela vazia — aguardando dados
                        </div>
                    </div>
                </div>
                );
            </main>
        </div>
    );
}

export default page