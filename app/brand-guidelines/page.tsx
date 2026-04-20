export default function BrandGuidelinesPage() {
    return (
        <section className="bg-[#F4F7F7] h-[calc(100vh-80px)] m-auto w-full px-52 py-[120px]">
            <div className="flex w-full">
                <div className="flex flex-col w-[50%]">
                {/* Logo and square images */}
                    <div className="w-[70%] gap-6 flex">
                        <img className="self-center" src="/brand/full_logo_2x.png" alt="" />
                        <img className="w-[200px] h-[200px]" src="/brand-guidelines/overlapping-rectangles.svg" alt="" />
                    </div>
                    {/* Color Pallet  */}
                    <div className="flex gap-6">
                        <div className="w-[80px] flex flex-col justify-center items-center h-[100px] rounded-lg bg-[#477f93]">
                            <p className="text-sm text-[#F4F7F7]">Primary</p>
                            <p className="text-sm text-[#F4F7F7]">#477f93</p>
                        </div>
                        <div className="w-[80px] flex flex-col justify-center items-center h-[100px] rounded-lg bg-[#DA9E18]">
                            <p className="text-sm text-[#F4F7F7]">Accent</p>
                            <p className="text-sm text-[#F4F7F7]">#DA9E18</p>
                        </div>
                        <div className="w-[80px] flex flex-col justify-center items-center h-[100px] rounded-lg bg-[#22282A]">
                            <p className="text-sm text-[#F4F7F7]">Dark</p>
                            <p className="text-sm text-[#F4F7F7]">#22282A</p>
                        </div>
                        <div className="w-[80px] flex flex-col justify-center items-center h-[100px] rounded-lg bg-[#F4F7F7] border-4 border-[#477f93]">
                            <p className="text-sm text-[#22282A]">Light</p>
                            <p className="text-sm text-[#22282A]">#F4F7F7</p>
                        </div>
                    </div>
                   
                </div>
                <div className="w-[90%] grid gap-4 self-center">
                     <div>
                        <h4 className="font-bold">October 25, 2026</h4>
                        <h1 className="font-extrabold text-4xl">Welcome to the Tank!</h1>
                        <p className="text-justify">It's time to take a break and have a swim. Here, you'll learn to move with the current, build your strength, and grow alongside the big fish until you're ready to lead new ones yourself. At TechTank, we're a community built with one goal to nurture junior software developers and provide the resources, connections, and support they need to thrive in Toronto's fast-moving tech scene.</p>
                    </div>
                    {/* Button examples */}
                    <div className="flex gap-3">
                        <button className="bg-[#477f93] text-[#F4F7F7] px-3 py-2 font-semibold rounded-md" disabled>Let's Dive</button>
                        <button className="bg-[#477f937a] text-[#22282A] px-3 py-2 font-semibold rounded-md" disabled>Let's Dive</button>
                        <button className="border-[#477f93] border-2 bg-[#F4F7F7] text-[#477f93] px-3 py-2 font-semibold rounded-md" disabled>Let's Dive</button>
                        <button className="px-3 py-2 font-semibold flex  gap-1" disabled> <img className="w-[22px] " src="/brand-guidelines/chains.svg" alt="" />Let's Dive</button>
                    </div>
                </div>
            </div>
            <div className="grid content-between w-full grid-cols-3 mt-32">
                
                <div>
                    <div>
                        <h1 className="font-extrabold text-3xl">Copywriting</h1>
                        <p>Poppins Geometrics sans serif typeface.</p>
                    </div>
                    <div className="mt-6 font-semibold grid grid-cols-3">
                        <p>Mentorship</p>
                        <p>Grounded</p>
                        <p>Supportive</p>
                        <p>Energetic</p>
                        <p>Growth</p>
                        <p>Guidance</p>
                    </div>
                </div>

                <div>
                    <div>
                        <h1 className="font-extrabold text-3xl">Font Family</h1>
                        <p>Poppins Geometric sans serif typeface.</p>
                    </div>
                    <div className="mt-6 font-semibold grid grid-cols-3">
                        <p>Notebook</p>
                        <p>Illuminate</p>
                        <p>Playground</p>
                        <p>Backpack</p>
                        <p>Questionaire</p>
                        <p>Cozy</p>
                    </div>
                </div>

                <div>
                    <div>
                        <h1 className="font-extrabold text-3xl">Iconography</h1>
                        <p>Polaris icons clean, minimal, design.</p>
                    </div>
                    <div className="mt-6 font-semibold align-middle gap-4 grid grid-cols-3">
                        <img className="w-[30px]" src="/brand-guidelines/calendar.svg" alt="Calendar" />
                        <img className="w-[30px]" src="/brand-guidelines/home.svg" alt="Home" />
                        <img className="w-[30px]" src="/brand-guidelines/chains.svg" alt="Link" />
                        <div className="flex">
                            <img className="w-[30px]" src="/brand-guidelines/bars.svg" alt="Bars" />
                            <img className="w-[30px]" src="/brand-guidelines/x.svg" alt="X" />
                        </div>
                        <img className="w-[30px]" src="/brand-guidelines/search.svg" alt="Search" />
                        <img className="w-[30px] self-center" src="/brand-guidelines/setting.svg" alt="Setting" />

                    </div>
                </div>

            </div>
        </section>
    )
}